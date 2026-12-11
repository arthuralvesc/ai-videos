import * as runtime from "@prisma/client/runtime/index-browser";
export const Decimal = runtime.Decimal;
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    Video: 'Video',
    Chunk: 'Chunk'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const VideoScalarFieldEnum = {
    id: 'id',
    ownerId: 'ownerId',
    title: 'title',
    status: 'status',
    originalKey: 'originalKey',
    outputKey: 'outputKey',
    thumbKey: 'thumbKey',
    durationSec: 'durationSec',
    transcript: 'transcript',
    segments: 'segments',
    summary: 'summary',
    chapters: 'chapters',
    tags: 'tags',
    attempts: 'attempts',
    lockedAt: 'lockedAt',
    error: 'error',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const ChunkScalarFieldEnum = {
    id: 'id',
    videoId: 'videoId',
    index: 'index',
    text: 'text',
    startSec: 'startSec',
    endSec: 'endSec'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const NullableJsonNullValueInput = {
    DbNull: DbNull,
    JsonNull: JsonNull
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const JsonNullValueFilter = {
    DbNull: DbNull,
    JsonNull: JsonNull,
    AnyNull: AnyNull
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map