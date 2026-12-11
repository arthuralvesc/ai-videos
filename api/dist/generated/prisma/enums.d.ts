export declare const VideoStatus: {
    readonly PENDING_UPLOAD: "PENDING_UPLOAD";
    readonly UPLOADED: "UPLOADED";
    readonly PROCESSING: "PROCESSING";
    readonly READY: "READY";
    readonly FAILED: "FAILED";
};
export type VideoStatus = (typeof VideoStatus)[keyof typeof VideoStatus];
