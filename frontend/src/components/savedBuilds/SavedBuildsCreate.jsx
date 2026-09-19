function SavedBuildsCreate({
    onCreate
}) {

    return (

        <section className="saved-builds-create">

            <div className="saved-builds-create-icon">

                <span>
                    +
                </span>

            </div>


            <div className="saved-builds-create-text">

                <strong>
                    ¿Tienes una nueva idea?
                </strong>

                <span>
                    Crea una nueva configuración y empieza
                    a armar tu PC ideal.
                </span>

            </div>


            <button
                type="button"
                onClick={onCreate}
            >

                Ir al Builder

                <strong>
                    →
                </strong>

            </button>

        </section>

    );

}


export default SavedBuildsCreate;