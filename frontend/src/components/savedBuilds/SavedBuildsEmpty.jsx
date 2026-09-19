function SavedBuildsEmpty({
    onCreate
}) {

    return (

        <section className="saved-builds-empty">

            <div className="saved-builds-empty-glow"></div>


            <div className="saved-builds-empty-icon">

                <span>
                    ◈
                </span>

            </div>


            <div className="saved-builds-empty-content">

                <span className="saved-builds-empty-label">
                    SIN CONFIGURACIONES
                </span>


                <h2>
                    Tu espacio está esperando una PC
                </h2>


                <p>
                    Arma tu primera configuración y
                    guárdala para poder recuperarla
                    cuando quieras.
                </p>


                <button
                    type="button"
                    className="saved-builds-create-button"
                    onClick={onCreate}
                >

                    <span>
                        ⚡
                    </span>

                    Armar mi PC

                    <strong>
                        →
                    </strong>

                </button>

            </div>

        </section>

    );

}


export default SavedBuildsEmpty;