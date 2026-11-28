import "server-only";
import { tables, relations, compoundKeys, type Row } from "./data";

/**
 * A small read-only query engine over the in-memory content tables. It accepts the same
 * arguments as Prisma's findMany / findUnique / findFirst / count / aggregate / groupBy for
 * the subset the site uses (where, select, include, _count, orderBy, take, skip, distinct),
 * so pages read content exactly as they did from the database. Writes are not supported:
 * content changes by editing the files and deploying.
 */

type Args = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

function related(table: string, row: Row, name: string): Row | Row[] | null {
  const rel = relations[table]?.[name];
  if (!rel) throw new Error(`content-store: unknown relation ${table}.${name}`);
  const target = tables[rel.table] ?? [];
  const value = row[rel.local];
  if (rel.kind === "one") return target.find((r) => r[rel.foreign] === value) ?? null;
  return target.filter((r) => r[rel.foreign] === value);
}

const isRelation = (table: string, key: string) => !!relations[table]?.[key];

function compare(a: unknown, b: unknown): number {
  if (a === b) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a) < String(b) ? -1 : 1;
}

function matchScalar(value: unknown, cond: unknown): boolean {
  if (cond === null) return value == null;
  if (cond instanceof Date) return value instanceof Date && value.getTime() === cond.getTime();
  if (typeof cond !== "object") return value === cond;
  const c = cond as Args;
  for (const [op, arg] of Object.entries(c)) {
    switch (op) {
      case "equals":
        if (!matchScalar(value, arg)) return false;
        break;
      case "not":
        if (arg !== null && typeof arg === "object" && !(arg instanceof Date)) {
          if (matchScalar(value, arg)) return false;
        } else if (matchScalar(value, arg)) return false;
        break;
      case "in":
        if (!(arg as unknown[]).some((v) => matchScalar(value, v))) return false;
        break;
      case "notIn":
        if ((arg as unknown[]).some((v) => matchScalar(value, v))) return false;
        break;
      case "contains":
      case "startsWith":
      case "endsWith": {
        if (typeof value !== "string") return false;
        const insensitive = c.mode === "insensitive";
        const v = insensitive ? value.toLowerCase() : value;
        const a = insensitive ? String(arg).toLowerCase() : String(arg);
        const ok = op === "contains" ? v.includes(a) : op === "startsWith" ? v.startsWith(a) : v.endsWith(a);
        if (!ok) return false;
        break;
      }
      case "mode":
        break;
      case "gt":
        if (value == null || compare(value, arg) <= 0) return false;
        break;
      case "gte":
        if (value == null || compare(value, arg) < 0) return false;
        break;
      case "lt":
        if (value == null || compare(value, arg) >= 0) return false;
        break;
      case "lte":
        if (value == null || compare(value, arg) > 0) return false;
        break;
      case "has":
        if (!Array.isArray(value) || !value.includes(arg)) return false;
        break;
      default:
        throw new Error(`content-store: unsupported filter "${op}"`);
    }
  }
  return true;
}

export function matches(table: string, row: Row, where: Args | undefined): boolean {
  if (!where) return true;
  for (const [key, cond] of Object.entries(where)) {
    if (cond === undefined) continue;
    if (key === "AND") {
      if (!(Array.isArray(cond) ? cond : [cond]).every((w) => matches(table, row, w))) return false;
    } else if (key === "OR") {
      if (!(cond as Args[]).some((w) => matches(table, row, w))) return false;
    } else if (key === "NOT") {
      if ((Array.isArray(cond) ? cond : [cond]).some((w) => matches(table, row, w))) return false;
    } else if (compoundKeys.has(key)) {
      if (!Object.entries(cond as Args).every(([k, v]) => matchScalar(row[k], v))) return false;
    } else if (isRelation(table, key)) {
      const rel = relations[table][key];
      const value = related(table, row, key);
      const c = cond as Args | null;
      if (rel.kind === "one") {
        const one = value as Row | null;
        if (c === null) {
          if (one) return false;
        } else if ("isNot" in c || "is" in c) {
          if ("is" in c && (c.is === null ? one : !one || !matches(rel.table, one, c.is))) return false;
          if ("isNot" in c && (c.isNot === null ? !one : one && matches(rel.table, one, c.isNot))) return false;
        } else if (!one || !matches(rel.table, one, c)) return false;
      } else {
        const many = value as Row[];
        if (c?.some && !many.some((r) => matches(rel.table, r, c.some))) return false;
        if (c?.every && !many.every((r) => matches(rel.table, r, c.every))) return false;
        if (c?.none && many.some((r) => matches(rel.table, r, c.none))) return false;
      }
    } else if (!matchScalar(row[key], cond)) return false;
  }
  return true;
}

function sort(rows: Row[], orderBy: Args | Args[] | undefined): Row[] {
  if (!orderBy) return rows;
  const keys = (Array.isArray(orderBy) ? orderBy : [orderBy]).flatMap((o) => Object.entries(o));
  return [...rows].sort((a, b) => {
    for (const [field, dir] of keys) {
      const d = compare(a[field], b[field]);
      if (d) return dir === "desc" ? -d : d;
    }
    return 0;
  });
}

function count(table: string, row: Row, spec: Args | true): Record<string, number> {
  const fields: Args = spec === true ? Object.fromEntries(Object.keys(relations[table] ?? {}).map((k) => [k, true])) : spec.select;
  const out: Record<string, number> = {};
  for (const [name, opt] of Object.entries(fields)) {
    if (!opt) continue;
    const rel = relations[table][name];
    const rows = related(table, row, name) as Row[];
    out[name] = opt === true ? rows.length : rows.filter((r) => matches(rel.table, r, opt.where)).length;
  }
  return out;
}

function shape(table: string, row: Row, args: Args): Row {
  const { select, include } = args;
  if (!select && !include) return { ...row };
  const out: Row = select ? {} : { ...row };
  for (const [key, opt] of Object.entries((select ?? include) as Args)) {
    if (!opt) continue;
    if (key === "_count") {
      out._count = count(table, row, opt);
    } else if (isRelation(table, key)) {
      const rel = relations[table][key];
      const value = related(table, row, key);
      const nested: Args = opt === true ? {} : opt;
      if (rel.kind === "one") out[key] = value ? shape(rel.table, value as Row, nested) : null;
      else out[key] = query(rel.table, value as Row[], nested);
    } else {
      out[key] = row[key];
    }
  }
  return out;
}

function query(table: string, rows: Row[], args: Args = {}): Row[] {
  let result = rows.filter((r) => matches(table, r, args.where));
  result = sort(result, args.orderBy);
  if (args.distinct) {
    const seen = new Set<string>();
    result = result.filter((r) => {
      const key = (args.distinct as string[]).map((f) => String(r[f])).join("\u0000");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
  if (args.skip) result = result.slice(args.skip);
  if (args.take != null) result = result.slice(0, args.take);
  return result.map((r) => shape(table, r, args));
}

function aggregate(rows: Row[], args: Args): Row {
  const out: Row = {};
  if (args._count) out._count = args._count === true ? rows.length : Object.fromEntries(Object.keys(args._count).map((k) => [k, rows.filter((r) => r[k] != null).length]));
  for (const op of ["_max", "_min"] as const) {
    if (!args[op]) continue;
    const res: Row = {};
    for (const field of Object.keys(args[op])) {
      const values = rows.map((r) => r[field]).filter((v) => v != null);
      res[field] = values.length ? values.reduce((a, b) => ((op === "_max" ? compare(a, b) >= 0 : compare(a, b) <= 0) ? a : b)) : null;
    }
    out[op] = res;
  }
  return out;
}

const readOnly = (table: string, method: string) => () => {
  throw new Error(`content-store: ${table}.${method} is not available. Content is read from files; edit them and redeploy.`);
};

function model(table: string) {
  const rows = () => tables[table] ?? [];
  return {
    findMany: async (args?: Args) => query(table, rows(), args),
    findFirst: async (args?: Args) => query(table, rows(), { ...args, take: 1 })[0] ?? null,
    findUnique: async (args: Args) => query(table, rows(), { ...args, take: 1 })[0] ?? null,
    findFirstOrThrow: async (args?: Args) => {
      const r = query(table, rows(), { ...args, take: 1 })[0];
      if (!r) throw new Error(`content-store: no ${table} found`);
      return r;
    },
    count: async (args?: Args) => rows().filter((r) => matches(table, r, args?.where)).length,
    aggregate: async (args: Args) => aggregate(rows().filter((r) => matches(table, r, args.where)), args),
    groupBy: async (args: Args) => {
      const groups = new Map<string, Row[]>();
      for (const r of rows().filter((row) => matches(table, row, args.where))) {
        const key = JSON.stringify((args.by as string[]).map((f) => r[f]));
        groups.set(key, [...(groups.get(key) ?? []), r]);
      }
      return [...groups.values()].map((g) => ({
        ...Object.fromEntries((args.by as string[]).map((f) => [f, g[0][f]])),
        ...aggregate(g, args),
      }));
    },
    create: readOnly(table, "create"),
    createMany: readOnly(table, "createMany"),
    update: readOnly(table, "update"),
    updateMany: readOnly(table, "updateMany"),
    upsert: readOnly(table, "upsert"),
    delete: readOnly(table, "delete"),
    deleteMany: readOnly(table, "deleteMany"),
  };
}

export const store = new Proxy({} as Record<string, ReturnType<typeof model>>, {
  get(cache, name: string) {
    if (typeof name !== "string" || name.startsWith("$") || name === "then") return undefined;
    if (!(name in tables)) throw new Error(`content-store: unknown table "${name}"`);
    return (cache[name] ??= model(name));
  },
});
