function CompatibilitySummary({
    compatibility
}) {

    const issues =
        compatibility?.issues || [];


    if (
        issues.length === 0
    ) {

        return null;

    }


    return (

        <div className="compatibility-summary">

            <div className="compatibility-summary-header">

                <strong>
                    Incompatibilidades detectadas
                </strong>

            </div>


            <div className="compatibility-issues">

                {
                    issues.map(
                        (
                            issue,
                            index
                        ) => (

                            <div
                                className="compatibility-issue"
                                key={index}
                            >

                                <span className="compatibility-issue-icon">
                                    !
                                </span>


                                <p>
                                    {issue.message}
                                </p>

                            </div>

                        )
                    )
                }

            </div>

        </div>

    );

}


export default CompatibilitySummary;