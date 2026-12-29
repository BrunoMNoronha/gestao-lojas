import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Camadas: src/lib é a base e não conhece componentes, actions nem rotas. Vale para o alias "@/" e
// para caminhos relativos que saem da pasta (../components, ../../actions...).
const UPPER_LAYERS = "^(?:@/|(?:.*/)?\\.\\./(?:src/)?)(?:components|actions|app)(?:/|$)";
const UPPER_LAYERS_MESSAGE =
  "src/lib não pode importar de components, actions nem app. Mova o tipo ou a função para src/lib, ou receba a dependência por parâmetro.";
// Nos seletores do ESLint a expressão fica entre barras, então as dela precisam de escape
const UPPER_LAYERS_LITERAL = `Literal[value=/${UPPER_LAYERS.replaceAll("/", "\\u002F")}/]`;

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["src/lib/**"],
    rules: {
      // import, import type e export ... from
      "no-restricted-imports": [
        "error",
        { patterns: [{ regex: UPPER_LAYERS, message: UPPER_LAYERS_MESSAGE }] },
      ],
      // import("...") como código e como tipo, que a regra acima não cobre
      "no-restricted-syntax": [
        "error",
        {
          selector: `:matches(ImportExpression, TSImportType) ${UPPER_LAYERS_LITERAL}`,
          message: UPPER_LAYERS_MESSAGE,
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Relatórios gerados pelo pnpm test:e2e (também fora do Git)
    "playwright-report/**",
    "test-results/**",
  ]),
]);

export default eslintConfig;
