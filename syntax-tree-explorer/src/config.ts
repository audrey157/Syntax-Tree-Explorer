interface AppConfig {
  syntaxTreeApiUrl: string;
}

const config: AppConfig = {
  syntaxTreeApiUrl: import.meta.env.VITE_SYNTAX_TREE_API_URL || 'http://notfound'
};

export default config;