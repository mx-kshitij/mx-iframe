import { ReactElement, createElement } from "react";
import classNames from "classnames";
import { MxIframeContainerProps } from "../typings/MxIframeProps";
import { enumReferrer, enumSandbox, executeAction, getDynamicValue } from "./util";
import "./ui/MxIframe.css";
import Iframe from "react-iframe";
import { IIframe } from "react-iframe/types";

const DEFAULT_CLASSNAME = "mx-iframe";

export function MxIframe({ 
    urlExpression,
    srcExpression,
    htmlContentExpression,
    uiSizeWidth,
    uiSizeHeight,
    miscLoading,
    miscSandbox,
    miscReferrerPolicy,
    miscAllowExpression,
    onLoad,
    onMouseOver,
    onMouseOut,
    class: className,
    style: styles,
    name
 }: MxIframeContainerProps): ReactElement {
    const url = getDynamicValue("", urlExpression);
    const src = getDynamicValue(null, srcExpression);
    const htmlContent = getDynamicValue(null, htmlContentExpression);
    const width = getDynamicValue(undefined, uiSizeWidth);
    const height = getDynamicValue(undefined, uiSizeHeight);
    const loading = miscLoading === "notSet" ? undefined : miscLoading;
    const allow = getDynamicValue(undefined, miscAllowExpression);
    const referrerpolicy = enumReferrer(miscReferrerPolicy);
    const sandbox = enumSandbox(miscSandbox);

    if (!htmlContent && (!url || url === null) && !src) {
        return <div className={classNames(DEFAULT_CLASSNAME, name, "no-valid-source")} />;
    }

    const iframeProps: IIframe = {
        url,
        className,
        width,
        height,
        loading,
        sandbox,
        referrerpolicy,
        allow,
        styles,
        onLoad: () => executeAction(onLoad),
        onMouseOver: () => executeAction(onMouseOver),
        onMouseOut: () => executeAction(onMouseOut)
    };

    // If HTML content is provided, render a native iframe with srcdoc
    if (htmlContent) {
        return (
            <iframe
                className={classNames(DEFAULT_CLASSNAME, className)}
                style={styles}
                width={width}
                height={height}
                srcDoc={htmlContent}
                loading={loading === "auto" ? undefined : loading}
                sandbox={sandbox}
                referrerPolicy={referrerpolicy}
                allow={allow}
                onLoad={() => executeAction(onLoad)}
                onMouseOver={() => executeAction(onMouseOver)}
                onMouseOut={() => executeAction(onMouseOut)}
                title={name}
            />
        );
    }

    if (src !== null) {
        iframeProps.src = src;
    }

    return <Iframe {...iframeProps} />;
}
