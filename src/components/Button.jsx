// Start coding here

export function Button(props) {

    const baseStyle = {
        padding: "16px 8px",
        borderRadius: "4px",
        width: "171.19px",
        height: "50px",
        color: "#FFFFFF",
        fontSize: "16px",
        display: "block",
        marginBottom: "10px",
    }

const getButtonVariantStyle = () => {
    switch (props.variant) {
        case "primary":
            return {backgroundColor: "#074EE8"};
        case "secondary":
            return {backgroundColor: "#07A4E8"}
        default:
            return { backgroundColor: "white" };
    }
};
    return (
        <button style ={{...baseStyle, ...getButtonVariantStyle()}}>
            {props.buttonText}
        </button>
    )
}
