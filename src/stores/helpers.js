import { REDIRECT_FROM_SN } from "./storage";

export const isSocialMediaAppBrowser = () => {
	const ua = navigator.userAgent.toLowerCase().trim();
	return REDIRECT_FROM_SN.filter((sn) => ua.includes(sn)).length > 0;
};
