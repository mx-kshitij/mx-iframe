import { ReactElement, createElement } from "react";
import { MxIframePreviewProps } from "../typings/MxIframeProps";

export function preview({  }: MxIframePreviewProps): ReactElement {
    return <div />;
}

export function getPreviewCss(): string {
    return require("./ui/MxIframe.css");
}
