import { u as ue } from "./index-BbWi0-cc.js";
const useToast = () => ({
  toast: ({ title, description, variant } = {}) => {
    const message = title || "";
    const options = description ? { description } : {};
    if (variant === "destructive") {
      ue.error(message, options);
    } else {
      ue.success(message, options);
    }
  }
});
export {
  useToast as u
};
