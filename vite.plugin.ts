import type { Plugin } from 'vite';
import { exactRegex } from '@rolldown/pluginutils';

export const cssResolvePlugin = (mode: string): Plugin => {
  const cssFileImport = '\'/src/global.css';
  const virtualModuleId = 'virtual:css-resolve';
  const resolvedVirtualModuleId = '/O' + virtualModuleId;

  return {
    name: 'css-resolve-plugin',
    resolveId: {
      filter: { id: exactRegex(virtualModuleId) },
      handler: () => resolvedVirtualModuleId,
    },
    load: {
      filter: { id: exactRegex(resolvedVirtualModuleId) },
      handler: () => {
        const widgetImport = `
          import styles from ${cssFileImport}?inline';
          export default styles;
        `;
        const appImport  = `import ${cssFileImport}'`;
        return mode === 'widget' ? widgetImport : appImport;
      },
    }
  };
};
