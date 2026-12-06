import type { FileWithPath } from '../model/files';
import { findByPathStart } from './findByPathStart';
import type { FileMap, RawGraph as Graph, Import, RawNode as Node } from './traversalTypes';
import { filterInvalidLinks, pushUniqueLink } from './traverseHelper';

export function generateAppGraph(
  fileMap: FileMap,
  componentFiles: FileWithPath[]
): Graph | undefined {
  const nodes: Node[] = [];
  const links = [];
  const fileNames = Object.keys(fileMap);

  for (const [fileName, file] of Object.entries(fileMap)) {
    if (!file.components) {
      return;
    }
    for (const [componentName, component] of Object.entries(file.components)) {
      // The node itself comes from buildResult.ts: here only its id.
      nodes.push({ id: `${fileName}#${componentName}` });

      if (component.extends) {
        component.extends.source = getCompleteFilePath(
          component.extends.source,
          fileName,
          componentFiles
        )!;
      }

      component.dependencies = [...component.dependencies!]
        .map(dependency => {
          dependency.source = getCompleteFilePath(dependency.source, fileName, componentFiles)!;
          return dependency.source && dependency;
        })
        .filter(d => d) as Import[];

      component.dependencies.forEach(dependency => {
        if (!dependency.source.startsWith('/')) {
          return;
        }

        // findByPathStart caches the answer per start
        if (!findByPathStart(fileNames, dependency.source, name => name)) {
          // console.warn('Dependency not found:', dependency);
          return;
        }

        if (dependency.name === 'default') {
          const defaultDependency = getDefaultExport(fileMap, dependency, fileName);

          if (!defaultDependency) {
            return;
          }

          dependency = defaultDependency;
        }

        const source = `${fileName}#${componentName}`;
        const target = `${dependency.source}#${dependency.name}`;
        pushUniqueLink({ source, target }, links);
      });

      if (component.extends) {
        const name = component.extends.name;
        const source = component.extends.source;

        pushUniqueLink(
          {
            source: `${source}#${name}`,
            target: `${fileName}#${componentName}`,
            inherits: true
          },
          links
        );
      }
    }
  }

  return filterInvalidLinks({ nodes, links }, true);
}

function getCompleteFilePath(importPath: string, fileName: string, componentFiles: FileWithPath[]) {
  const hasExtension = importPath.includes('.');
  const filePath = hasExtension ? importPath : importPath + '.';

  // findByPathStart caches the answer per start
  let file = findByPathStart(componentFiles, filePath, componentFile => componentFile.path);

  if (!file && !hasExtension) {
    const indexPath = importPath + '/index.';
    file = findByPathStart(componentFiles, indexPath, componentFile => componentFile.path);
  }

  if (!file && importPath.startsWith('/')) {
    console.error(`File path not found: ${importPath} (${fileName})`);
    return;
  }

  return file ? file.path : importPath;
}

function getDefaultExport(fileMap: FileMap, dependency: Import, currentFileName: string): Import | undefined {
  const fileName = Object.keys(fileMap).find(name => name === dependency.source);

  if (!fileName || !fileMap[fileName]!.defaultExport) {
    console.error(`Default export not found: ${dependency.source} (${currentFileName})`);
    return;
  }

  const defaultExport = fileMap[fileName]!.defaultExport;

  // default export is an import
  if (defaultExport.startsWith('/')) {
    const parts = defaultExport.split('#');
    const importPath = parts[0];
    const importName = parts[1];

    if (importName === 'default') {
      return getDefaultExport(fileMap, { source: importPath!, name: importName }, currentFileName);
    }
  }

  dependency.name = defaultExport;
  return dependency;
}
