import {
    useMemo
} from "react";

import {
    checkBuildCompatibility
} from "../utils/compatibility";


// =========================================================
// BUILD COMPATIBILITY HOOK
// =========================================================

export const useBuildCompatibility = (
    build
) => {

    const compatibility =
        useMemo(
            () =>
                checkBuildCompatibility(
                    build
                ),
            [build]
        );


    return {

        compatibility,

        isCompatible:
            compatibility.compatible,

        issues:
            compatibility.issues || []

    };

};


export default useBuildCompatibility;