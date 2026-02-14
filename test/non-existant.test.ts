import { it, expect     } from "bun:test";
import {query} from "../src";

it('should throws', async () => {
    expect(query({ query: "Zd2vmUpwdxuTctsK4nR9C9wRtuL3FQDk" }))
        .rejects.toHaveProperty("message", "Request failed with status code 400");
});
