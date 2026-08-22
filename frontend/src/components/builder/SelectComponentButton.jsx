// =========================================================
// SELECT COMPONENT BUTTON
// =========================================================

function SelectComponentButton({
    component,
    onSelect
}) {

    return (

        <button

            type="button"

            className="select-component-button"

            onClick={() =>
                onSelect(
                    component
                )
            }

        >

            + Seleccionar

        </button>

    );

}


export default SelectComponentButton;