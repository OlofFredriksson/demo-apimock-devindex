import { defineMock } from "@forsakringskassan/apimock-express/helpers";

const mock = defineMock({
    meta: {
        url: "/api/add",
        method: "POST",
    },
    responses: [
        {
            request: {
                cookies: {
                    postUser: "500x"
                }
            },
            response: {
                status: 500,
            }
        }
    ],
    defaultResponse: {
        status: 200,
    },
});

export default mock;