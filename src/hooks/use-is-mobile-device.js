import { useSelector } from "react-redux";
import { getCurrentDeviceType } from "@src/store/redux/features/device/deviceSlice";

export const useIsMobileDevice = () => {
  const deviceType = useSelector(getCurrentDeviceType);
  const isMobileDevice = !!deviceType?.toLowerCase()?.includes("handset"); // this is mobile

  return { isMobileDevice };
};
