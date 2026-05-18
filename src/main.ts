import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

/* Genväg för demo-syfte. Dev och Build skall ha olika entrypoints i en riktig setup. */
import devindexMenu from "@forsakringskassan/devindex-menu";

 devindexMenu([
     {
         key: "getUsers",
         title: "/api/get-users",
         options: [{
             title: "Default",
             value: ""
         },
        {
             title: "One user",
             value: "one-user"
         }],
     },

     {
         key: "postUser",
         title: "/api/add",
         options: [{
             title: "Default",
             value: ""
         },
        {
             title: "500x",
             value: "500x"
         }],
     },
 ]);
createApp(App).mount('#app')
