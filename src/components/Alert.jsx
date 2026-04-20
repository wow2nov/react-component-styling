// Start coding here
import redIcon from "../assets/redIcon.svg";
import orangeIcon from "../assets/orangeIcon.svg";
import yellowIcon from "../assets/yellowIcon.svg";
import greenIcon from "../assets/greenIcon.svg";

export function Alert(props) {

    const baseStyle = {
    padding: "16px 25px",
    borderRadius: "10px",
    width: "650px",
    height: "76px",
    color: "#444444",
    fontSize: "20px",
    display: "block",
    marginBottom: "10px",
    fontWeight: "700",
        }
    
const getAlertVariantStyle = () => {
     switch (props.variant) {
        case "red":
            return { backgroundColor: "#F9C8C8" };
        case "orange":
            return { backgroundColor: "#F9D9C8" };
        case "yellow":
            return { backgroundColor: "#F9EBC8" };
        case "green":
            return { backgroundColor: "#CEF7CD" };
        default:
            return { backgroundColor: "white" };
            }
          };

          const getIcon = () => {
            switch (props.variant) {
              case "red":
                return redIcon;
              case "orange":
                return orangeIcon;
              case "yellow":
                return  yellowIcon;
              case "green":
                return greenIcon;
              default:
                return null;
            }
          };

          return (
            <div
              style={{
                ...baseStyle,
                ...getAlertVariantStyle(),
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <img src={getIcon()} alt="icon" width="24" />
              <span>{props.children}</span>
            </div>
          );
        }