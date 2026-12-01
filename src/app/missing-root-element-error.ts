export class MissingRootElementError extends Error {
  constructor(elementId: string) {
    super(`Root element #${elementId} not found in index.html.`);
    this.name = 'MissingRootElementError';
  }
}
