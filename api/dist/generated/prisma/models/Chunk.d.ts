import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ChunkModel = runtime.Types.Result.DefaultSelection<Prisma.$ChunkPayload>;
export type AggregateChunk = {
    _count: ChunkCountAggregateOutputType | null;
    _avg: ChunkAvgAggregateOutputType | null;
    _sum: ChunkSumAggregateOutputType | null;
    _min: ChunkMinAggregateOutputType | null;
    _max: ChunkMaxAggregateOutputType | null;
};
export type ChunkAvgAggregateOutputType = {
    index: number | null;
    startSec: number | null;
    endSec: number | null;
};
export type ChunkSumAggregateOutputType = {
    index: number | null;
    startSec: number | null;
    endSec: number | null;
};
export type ChunkMinAggregateOutputType = {
    id: string | null;
    videoId: string | null;
    index: number | null;
    text: string | null;
    startSec: number | null;
    endSec: number | null;
};
export type ChunkMaxAggregateOutputType = {
    id: string | null;
    videoId: string | null;
    index: number | null;
    text: string | null;
    startSec: number | null;
    endSec: number | null;
};
export type ChunkCountAggregateOutputType = {
    id: number;
    videoId: number;
    index: number;
    text: number;
    startSec: number;
    endSec: number;
    _all: number;
};
export type ChunkAvgAggregateInputType = {
    index?: true;
    startSec?: true;
    endSec?: true;
};
export type ChunkSumAggregateInputType = {
    index?: true;
    startSec?: true;
    endSec?: true;
};
export type ChunkMinAggregateInputType = {
    id?: true;
    videoId?: true;
    index?: true;
    text?: true;
    startSec?: true;
    endSec?: true;
};
export type ChunkMaxAggregateInputType = {
    id?: true;
    videoId?: true;
    index?: true;
    text?: true;
    startSec?: true;
    endSec?: true;
};
export type ChunkCountAggregateInputType = {
    id?: true;
    videoId?: true;
    index?: true;
    text?: true;
    startSec?: true;
    endSec?: true;
    _all?: true;
};
export type ChunkAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChunkWhereInput;
    orderBy?: Prisma.ChunkOrderByWithRelationInput | Prisma.ChunkOrderByWithRelationInput[];
    cursor?: Prisma.ChunkWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ChunkCountAggregateInputType;
    _avg?: ChunkAvgAggregateInputType;
    _sum?: ChunkSumAggregateInputType;
    _min?: ChunkMinAggregateInputType;
    _max?: ChunkMaxAggregateInputType;
};
export type GetChunkAggregateType<T extends ChunkAggregateArgs> = {
    [P in keyof T & keyof AggregateChunk]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateChunk[P]> : Prisma.GetScalarType<T[P], AggregateChunk[P]>;
};
export type ChunkGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChunkWhereInput;
    orderBy?: Prisma.ChunkOrderByWithAggregationInput | Prisma.ChunkOrderByWithAggregationInput[];
    by: Prisma.ChunkScalarFieldEnum[] | Prisma.ChunkScalarFieldEnum;
    having?: Prisma.ChunkScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ChunkCountAggregateInputType | true;
    _avg?: ChunkAvgAggregateInputType;
    _sum?: ChunkSumAggregateInputType;
    _min?: ChunkMinAggregateInputType;
    _max?: ChunkMaxAggregateInputType;
};
export type ChunkGroupByOutputType = {
    id: string;
    videoId: string;
    index: number;
    text: string;
    startSec: number | null;
    endSec: number | null;
    _count: ChunkCountAggregateOutputType | null;
    _avg: ChunkAvgAggregateOutputType | null;
    _sum: ChunkSumAggregateOutputType | null;
    _min: ChunkMinAggregateOutputType | null;
    _max: ChunkMaxAggregateOutputType | null;
};
export type GetChunkGroupByPayload<T extends ChunkGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ChunkGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ChunkGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ChunkGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ChunkGroupByOutputType[P]>;
}>>;
export type ChunkWhereInput = {
    AND?: Prisma.ChunkWhereInput | Prisma.ChunkWhereInput[];
    OR?: Prisma.ChunkWhereInput[];
    NOT?: Prisma.ChunkWhereInput | Prisma.ChunkWhereInput[];
    id?: Prisma.StringFilter<"Chunk"> | string;
    videoId?: Prisma.StringFilter<"Chunk"> | string;
    index?: Prisma.IntFilter<"Chunk"> | number;
    text?: Prisma.StringFilter<"Chunk"> | string;
    startSec?: Prisma.FloatNullableFilter<"Chunk"> | number | null;
    endSec?: Prisma.FloatNullableFilter<"Chunk"> | number | null;
    video?: Prisma.XOR<Prisma.VideoScalarRelationFilter, Prisma.VideoWhereInput>;
};
export type ChunkOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    videoId?: Prisma.SortOrder;
    index?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    startSec?: Prisma.SortOrderInput | Prisma.SortOrder;
    endSec?: Prisma.SortOrderInput | Prisma.SortOrder;
    video?: Prisma.VideoOrderByWithRelationInput;
};
export type ChunkWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ChunkWhereInput | Prisma.ChunkWhereInput[];
    OR?: Prisma.ChunkWhereInput[];
    NOT?: Prisma.ChunkWhereInput | Prisma.ChunkWhereInput[];
    videoId?: Prisma.StringFilter<"Chunk"> | string;
    index?: Prisma.IntFilter<"Chunk"> | number;
    text?: Prisma.StringFilter<"Chunk"> | string;
    startSec?: Prisma.FloatNullableFilter<"Chunk"> | number | null;
    endSec?: Prisma.FloatNullableFilter<"Chunk"> | number | null;
    video?: Prisma.XOR<Prisma.VideoScalarRelationFilter, Prisma.VideoWhereInput>;
}, "id">;
export type ChunkOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    videoId?: Prisma.SortOrder;
    index?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    startSec?: Prisma.SortOrderInput | Prisma.SortOrder;
    endSec?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.ChunkCountOrderByAggregateInput;
    _avg?: Prisma.ChunkAvgOrderByAggregateInput;
    _max?: Prisma.ChunkMaxOrderByAggregateInput;
    _min?: Prisma.ChunkMinOrderByAggregateInput;
    _sum?: Prisma.ChunkSumOrderByAggregateInput;
};
export type ChunkScalarWhereWithAggregatesInput = {
    AND?: Prisma.ChunkScalarWhereWithAggregatesInput | Prisma.ChunkScalarWhereWithAggregatesInput[];
    OR?: Prisma.ChunkScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ChunkScalarWhereWithAggregatesInput | Prisma.ChunkScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Chunk"> | string;
    videoId?: Prisma.StringWithAggregatesFilter<"Chunk"> | string;
    index?: Prisma.IntWithAggregatesFilter<"Chunk"> | number;
    text?: Prisma.StringWithAggregatesFilter<"Chunk"> | string;
    startSec?: Prisma.FloatNullableWithAggregatesFilter<"Chunk"> | number | null;
    endSec?: Prisma.FloatNullableWithAggregatesFilter<"Chunk"> | number | null;
};
export type ChunkCreateInput = {
    id?: string;
    index: number;
    text: string;
    startSec?: number | null;
    endSec?: number | null;
    video: Prisma.VideoCreateNestedOneWithoutChunksInput;
};
export type ChunkUncheckedCreateInput = {
    id?: string;
    videoId: string;
    index: number;
    text: string;
    startSec?: number | null;
    endSec?: number | null;
};
export type ChunkUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    index?: Prisma.IntFieldUpdateOperationsInput | number;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    startSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    endSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    video?: Prisma.VideoUpdateOneRequiredWithoutChunksNestedInput;
};
export type ChunkUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    videoId?: Prisma.StringFieldUpdateOperationsInput | string;
    index?: Prisma.IntFieldUpdateOperationsInput | number;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    startSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    endSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
};
export type ChunkCreateManyInput = {
    id?: string;
    videoId: string;
    index: number;
    text: string;
    startSec?: number | null;
    endSec?: number | null;
};
export type ChunkUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    index?: Prisma.IntFieldUpdateOperationsInput | number;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    startSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    endSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
};
export type ChunkUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    videoId?: Prisma.StringFieldUpdateOperationsInput | string;
    index?: Prisma.IntFieldUpdateOperationsInput | number;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    startSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    endSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
};
export type ChunkListRelationFilter = {
    every?: Prisma.ChunkWhereInput;
    some?: Prisma.ChunkWhereInput;
    none?: Prisma.ChunkWhereInput;
};
export type ChunkOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ChunkCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    videoId?: Prisma.SortOrder;
    index?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    startSec?: Prisma.SortOrder;
    endSec?: Prisma.SortOrder;
};
export type ChunkAvgOrderByAggregateInput = {
    index?: Prisma.SortOrder;
    startSec?: Prisma.SortOrder;
    endSec?: Prisma.SortOrder;
};
export type ChunkMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    videoId?: Prisma.SortOrder;
    index?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    startSec?: Prisma.SortOrder;
    endSec?: Prisma.SortOrder;
};
export type ChunkMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    videoId?: Prisma.SortOrder;
    index?: Prisma.SortOrder;
    text?: Prisma.SortOrder;
    startSec?: Prisma.SortOrder;
    endSec?: Prisma.SortOrder;
};
export type ChunkSumOrderByAggregateInput = {
    index?: Prisma.SortOrder;
    startSec?: Prisma.SortOrder;
    endSec?: Prisma.SortOrder;
};
export type ChunkCreateNestedManyWithoutVideoInput = {
    create?: Prisma.XOR<Prisma.ChunkCreateWithoutVideoInput, Prisma.ChunkUncheckedCreateWithoutVideoInput> | Prisma.ChunkCreateWithoutVideoInput[] | Prisma.ChunkUncheckedCreateWithoutVideoInput[];
    connectOrCreate?: Prisma.ChunkCreateOrConnectWithoutVideoInput | Prisma.ChunkCreateOrConnectWithoutVideoInput[];
    createMany?: Prisma.ChunkCreateManyVideoInputEnvelope;
    connect?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
};
export type ChunkUncheckedCreateNestedManyWithoutVideoInput = {
    create?: Prisma.XOR<Prisma.ChunkCreateWithoutVideoInput, Prisma.ChunkUncheckedCreateWithoutVideoInput> | Prisma.ChunkCreateWithoutVideoInput[] | Prisma.ChunkUncheckedCreateWithoutVideoInput[];
    connectOrCreate?: Prisma.ChunkCreateOrConnectWithoutVideoInput | Prisma.ChunkCreateOrConnectWithoutVideoInput[];
    createMany?: Prisma.ChunkCreateManyVideoInputEnvelope;
    connect?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
};
export type ChunkUpdateManyWithoutVideoNestedInput = {
    create?: Prisma.XOR<Prisma.ChunkCreateWithoutVideoInput, Prisma.ChunkUncheckedCreateWithoutVideoInput> | Prisma.ChunkCreateWithoutVideoInput[] | Prisma.ChunkUncheckedCreateWithoutVideoInput[];
    connectOrCreate?: Prisma.ChunkCreateOrConnectWithoutVideoInput | Prisma.ChunkCreateOrConnectWithoutVideoInput[];
    upsert?: Prisma.ChunkUpsertWithWhereUniqueWithoutVideoInput | Prisma.ChunkUpsertWithWhereUniqueWithoutVideoInput[];
    createMany?: Prisma.ChunkCreateManyVideoInputEnvelope;
    set?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
    disconnect?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
    delete?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
    connect?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
    update?: Prisma.ChunkUpdateWithWhereUniqueWithoutVideoInput | Prisma.ChunkUpdateWithWhereUniqueWithoutVideoInput[];
    updateMany?: Prisma.ChunkUpdateManyWithWhereWithoutVideoInput | Prisma.ChunkUpdateManyWithWhereWithoutVideoInput[];
    deleteMany?: Prisma.ChunkScalarWhereInput | Prisma.ChunkScalarWhereInput[];
};
export type ChunkUncheckedUpdateManyWithoutVideoNestedInput = {
    create?: Prisma.XOR<Prisma.ChunkCreateWithoutVideoInput, Prisma.ChunkUncheckedCreateWithoutVideoInput> | Prisma.ChunkCreateWithoutVideoInput[] | Prisma.ChunkUncheckedCreateWithoutVideoInput[];
    connectOrCreate?: Prisma.ChunkCreateOrConnectWithoutVideoInput | Prisma.ChunkCreateOrConnectWithoutVideoInput[];
    upsert?: Prisma.ChunkUpsertWithWhereUniqueWithoutVideoInput | Prisma.ChunkUpsertWithWhereUniqueWithoutVideoInput[];
    createMany?: Prisma.ChunkCreateManyVideoInputEnvelope;
    set?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
    disconnect?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
    delete?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
    connect?: Prisma.ChunkWhereUniqueInput | Prisma.ChunkWhereUniqueInput[];
    update?: Prisma.ChunkUpdateWithWhereUniqueWithoutVideoInput | Prisma.ChunkUpdateWithWhereUniqueWithoutVideoInput[];
    updateMany?: Prisma.ChunkUpdateManyWithWhereWithoutVideoInput | Prisma.ChunkUpdateManyWithWhereWithoutVideoInput[];
    deleteMany?: Prisma.ChunkScalarWhereInput | Prisma.ChunkScalarWhereInput[];
};
export type ChunkCreateWithoutVideoInput = {
    id?: string;
    index: number;
    text: string;
    startSec?: number | null;
    endSec?: number | null;
};
export type ChunkUncheckedCreateWithoutVideoInput = {
    id?: string;
    index: number;
    text: string;
    startSec?: number | null;
    endSec?: number | null;
};
export type ChunkCreateOrConnectWithoutVideoInput = {
    where: Prisma.ChunkWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChunkCreateWithoutVideoInput, Prisma.ChunkUncheckedCreateWithoutVideoInput>;
};
export type ChunkCreateManyVideoInputEnvelope = {
    data: Prisma.ChunkCreateManyVideoInput | Prisma.ChunkCreateManyVideoInput[];
    skipDuplicates?: boolean;
};
export type ChunkUpsertWithWhereUniqueWithoutVideoInput = {
    where: Prisma.ChunkWhereUniqueInput;
    update: Prisma.XOR<Prisma.ChunkUpdateWithoutVideoInput, Prisma.ChunkUncheckedUpdateWithoutVideoInput>;
    create: Prisma.XOR<Prisma.ChunkCreateWithoutVideoInput, Prisma.ChunkUncheckedCreateWithoutVideoInput>;
};
export type ChunkUpdateWithWhereUniqueWithoutVideoInput = {
    where: Prisma.ChunkWhereUniqueInput;
    data: Prisma.XOR<Prisma.ChunkUpdateWithoutVideoInput, Prisma.ChunkUncheckedUpdateWithoutVideoInput>;
};
export type ChunkUpdateManyWithWhereWithoutVideoInput = {
    where: Prisma.ChunkScalarWhereInput;
    data: Prisma.XOR<Prisma.ChunkUpdateManyMutationInput, Prisma.ChunkUncheckedUpdateManyWithoutVideoInput>;
};
export type ChunkScalarWhereInput = {
    AND?: Prisma.ChunkScalarWhereInput | Prisma.ChunkScalarWhereInput[];
    OR?: Prisma.ChunkScalarWhereInput[];
    NOT?: Prisma.ChunkScalarWhereInput | Prisma.ChunkScalarWhereInput[];
    id?: Prisma.StringFilter<"Chunk"> | string;
    videoId?: Prisma.StringFilter<"Chunk"> | string;
    index?: Prisma.IntFilter<"Chunk"> | number;
    text?: Prisma.StringFilter<"Chunk"> | string;
    startSec?: Prisma.FloatNullableFilter<"Chunk"> | number | null;
    endSec?: Prisma.FloatNullableFilter<"Chunk"> | number | null;
};
export type ChunkCreateManyVideoInput = {
    id?: string;
    index: number;
    text: string;
    startSec?: number | null;
    endSec?: number | null;
};
export type ChunkUpdateWithoutVideoInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    index?: Prisma.IntFieldUpdateOperationsInput | number;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    startSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    endSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
};
export type ChunkUncheckedUpdateWithoutVideoInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    index?: Prisma.IntFieldUpdateOperationsInput | number;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    startSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    endSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
};
export type ChunkUncheckedUpdateManyWithoutVideoInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    index?: Prisma.IntFieldUpdateOperationsInput | number;
    text?: Prisma.StringFieldUpdateOperationsInput | string;
    startSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
    endSec?: Prisma.NullableFloatFieldUpdateOperationsInput | number | null;
};
export type ChunkSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    videoId?: boolean;
    index?: boolean;
    text?: boolean;
    startSec?: boolean;
    endSec?: boolean;
    video?: boolean | Prisma.VideoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chunk"]>;
export type ChunkSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    videoId?: boolean;
    index?: boolean;
    text?: boolean;
    startSec?: boolean;
    endSec?: boolean;
    video?: boolean | Prisma.VideoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chunk"]>;
export type ChunkSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    videoId?: boolean;
    index?: boolean;
    text?: boolean;
    startSec?: boolean;
    endSec?: boolean;
    video?: boolean | Prisma.VideoDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chunk"]>;
export type ChunkSelectScalar = {
    id?: boolean;
    videoId?: boolean;
    index?: boolean;
    text?: boolean;
    startSec?: boolean;
    endSec?: boolean;
};
export type ChunkOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "videoId" | "index" | "text" | "startSec" | "endSec", ExtArgs["result"]["chunk"]>;
export type ChunkInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    video?: boolean | Prisma.VideoDefaultArgs<ExtArgs>;
};
export type ChunkIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    video?: boolean | Prisma.VideoDefaultArgs<ExtArgs>;
};
export type ChunkIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    video?: boolean | Prisma.VideoDefaultArgs<ExtArgs>;
};
export type $ChunkPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Chunk";
    objects: {
        video: Prisma.$VideoPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        videoId: string;
        index: number;
        text: string;
        startSec: number | null;
        endSec: number | null;
    }, ExtArgs["result"]["chunk"]>;
    composites: {};
};
export type ChunkGetPayload<S extends boolean | null | undefined | ChunkDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ChunkPayload, S>;
export type ChunkCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ChunkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ChunkCountAggregateInputType | true;
};
export interface ChunkDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Chunk'];
        meta: {
            name: 'Chunk';
        };
    };
    findUnique<T extends ChunkFindUniqueArgs>(args: Prisma.SelectSubset<T, ChunkFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ChunkClient<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ChunkFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ChunkFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChunkClient<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ChunkFindFirstArgs>(args?: Prisma.SelectSubset<T, ChunkFindFirstArgs<ExtArgs>>): Prisma.Prisma__ChunkClient<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ChunkFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ChunkFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChunkClient<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ChunkFindManyArgs>(args?: Prisma.SelectSubset<T, ChunkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ChunkCreateArgs>(args: Prisma.SelectSubset<T, ChunkCreateArgs<ExtArgs>>): Prisma.Prisma__ChunkClient<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ChunkCreateManyArgs>(args?: Prisma.SelectSubset<T, ChunkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ChunkCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ChunkCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ChunkDeleteArgs>(args: Prisma.SelectSubset<T, ChunkDeleteArgs<ExtArgs>>): Prisma.Prisma__ChunkClient<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ChunkUpdateArgs>(args: Prisma.SelectSubset<T, ChunkUpdateArgs<ExtArgs>>): Prisma.Prisma__ChunkClient<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ChunkDeleteManyArgs>(args?: Prisma.SelectSubset<T, ChunkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ChunkUpdateManyArgs>(args: Prisma.SelectSubset<T, ChunkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ChunkUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ChunkUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ChunkUpsertArgs>(args: Prisma.SelectSubset<T, ChunkUpsertArgs<ExtArgs>>): Prisma.Prisma__ChunkClient<runtime.Types.Result.GetResult<Prisma.$ChunkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ChunkCountArgs>(args?: Prisma.Subset<T, ChunkCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ChunkCountAggregateOutputType> : number>;
    aggregate<T extends ChunkAggregateArgs>(args: Prisma.Subset<T, ChunkAggregateArgs>): Prisma.PrismaPromise<GetChunkAggregateType<T>>;
    groupBy<T extends ChunkGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ChunkGroupByArgs['orderBy'];
    } : {
        orderBy?: ChunkGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ChunkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChunkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ChunkFieldRefs;
}
export interface Prisma__ChunkClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    video<T extends Prisma.VideoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VideoDefaultArgs<ExtArgs>>): Prisma.Prisma__VideoClient<runtime.Types.Result.GetResult<Prisma.$VideoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ChunkFieldRefs {
    readonly id: Prisma.FieldRef<"Chunk", 'String'>;
    readonly videoId: Prisma.FieldRef<"Chunk", 'String'>;
    readonly index: Prisma.FieldRef<"Chunk", 'Int'>;
    readonly text: Prisma.FieldRef<"Chunk", 'String'>;
    readonly startSec: Prisma.FieldRef<"Chunk", 'Float'>;
    readonly endSec: Prisma.FieldRef<"Chunk", 'Float'>;
}
export type ChunkFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
    where: Prisma.ChunkWhereUniqueInput;
};
export type ChunkFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
    where: Prisma.ChunkWhereUniqueInput;
};
export type ChunkFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
    where?: Prisma.ChunkWhereInput;
    orderBy?: Prisma.ChunkOrderByWithRelationInput | Prisma.ChunkOrderByWithRelationInput[];
    cursor?: Prisma.ChunkWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChunkScalarFieldEnum | Prisma.ChunkScalarFieldEnum[];
};
export type ChunkFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
    where?: Prisma.ChunkWhereInput;
    orderBy?: Prisma.ChunkOrderByWithRelationInput | Prisma.ChunkOrderByWithRelationInput[];
    cursor?: Prisma.ChunkWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChunkScalarFieldEnum | Prisma.ChunkScalarFieldEnum[];
};
export type ChunkFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
    where?: Prisma.ChunkWhereInput;
    orderBy?: Prisma.ChunkOrderByWithRelationInput | Prisma.ChunkOrderByWithRelationInput[];
    cursor?: Prisma.ChunkWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChunkScalarFieldEnum | Prisma.ChunkScalarFieldEnum[];
};
export type ChunkCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChunkCreateInput, Prisma.ChunkUncheckedCreateInput>;
};
export type ChunkCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ChunkCreateManyInput | Prisma.ChunkCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ChunkCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    data: Prisma.ChunkCreateManyInput | Prisma.ChunkCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ChunkIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ChunkUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChunkUpdateInput, Prisma.ChunkUncheckedUpdateInput>;
    where: Prisma.ChunkWhereUniqueInput;
};
export type ChunkUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ChunkUpdateManyMutationInput, Prisma.ChunkUncheckedUpdateManyInput>;
    where?: Prisma.ChunkWhereInput;
    limit?: number;
};
export type ChunkUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChunkUpdateManyMutationInput, Prisma.ChunkUncheckedUpdateManyInput>;
    where?: Prisma.ChunkWhereInput;
    limit?: number;
    include?: Prisma.ChunkIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ChunkUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
    where: Prisma.ChunkWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChunkCreateInput, Prisma.ChunkUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ChunkUpdateInput, Prisma.ChunkUncheckedUpdateInput>;
};
export type ChunkDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
    where: Prisma.ChunkWhereUniqueInput;
};
export type ChunkDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChunkWhereInput;
    limit?: number;
};
export type ChunkDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChunkSelect<ExtArgs> | null;
    omit?: Prisma.ChunkOmit<ExtArgs> | null;
    include?: Prisma.ChunkInclude<ExtArgs> | null;
};
