// TODO
import { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
    schema: "http://localhost:4000",
    documents: ["src/**/*.tsx"],
    generates: {
        "./src/__generated__/": {
            // TODO
            preset: 'client',
            presetConfig: {
                //TODO
                gqlTagName: 'gql'
            }
        },
        "./src/__generated__/types.ts":{
            plugins: ["typescript", "typescript-operations"],
        }
    },
    // ignoreNoDocuments: true // We want to know if there are no docs for codegen to scan
}

export default config