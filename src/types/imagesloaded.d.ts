declare module 'imagesloaded' {
  function imagesLoaded(
    elem: Element | string | NodeList | HTMLCollection,
    callback?: (instance: unknown) => void
  ): void;
  export = imagesLoaded;
}
