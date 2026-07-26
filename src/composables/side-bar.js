import { ref } from "vue"

const openSideBarMenu = ref(false);

export const useSideBar = () => {

    const toggleSidebarMenu = () => {
        openSideBarMenu.value = !openSideBarMenu.value
        console.log('openSideBarMenu.value: ', openSideBarMenu.value);
    }

    return {
        openSideBarMenu,
        toggleSidebarMenu
    }
}
