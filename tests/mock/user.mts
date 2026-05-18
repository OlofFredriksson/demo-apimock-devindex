import { defineMock } from "@forsakringskassan/apimock-express/helpers";

const mock = defineMock({
    meta: {
        url: "/api/users",
        method: "GET",
    },
    responses: [
        {
            request: {
                cookies: {
                    getUsers: "one-user"
                }
            },
            response: {
                status: 200,
                body: [{ userId: 1, name: "Fred Flintstone" },]
            }
        }
    ],
    defaultResponse: {
        status: 200,
        body: [
            { userId: 1, name: "Fred Flintstone" },
            { userId: 2, name: "Barney Rubble" },
        ],
    },
});

export default mock;