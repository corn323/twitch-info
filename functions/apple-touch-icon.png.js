// Apple touch icon 180x180（PNG 以 base64 內嵌，Cloudflare Pages Function 回傳）
// 重新產生方式：見 README「圖示與 OG 圖」；改圖後把新 PNG 的 base64 貼回來即可。
const BASE64 =
'iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAIAAACyr5FlAAAFAklEQVR4nO3cT27TQBSAcTfqypGiLivBGbgOO+7BCXoPdlyHM3AC\npHjNwig1rp89npn33vz5fisEyTSa+fLitKFPt9vLoGwcr9pfokPTdNf+Es9K6xKEttUOa7SSOQ6a8PLY+YyV5ImDJsoxn0WWRFLj\nIIsyZUnkkv4IUKxxvKacUeTkIIuKRE+RmMlBGTWKOLVzk4MsqnZ2hJyYHJTRhvBzDI2DMloSeJpBcVBGe0LO9DgOymjV4ckexEEZ\nbds/3704KKMHO6csxkEZ/ZDOOunb52jbdhyMjd5snvhGHJTRp4/nzssKROs4GBs9W53+Zeff0KFlA7ysQPQeB2MDs0cJTA6IiAOi\nf3HwmoKluQcmB0TEAdFl4DUFW8bxyuSAiDggIg6ILlxwQMLkgIg4INL6tU8pvn/57f0QHLz9+uz9ENaeXl8/eT+GYeg1CEkhofjH\nQRYS90Q84yCLEI6J+MRBFme5JOLwboUyIrhsmnUclBHNfutM46CMRMYbaBcHZWRhuY1GcVBGRmabaREHZWRns6XqcVCGEoON5Qdv\nEOnGwdhQpb29TA6IFONgbBhQ3WQmB0RacTA2zOhtNZMDIuKAiDggUomDCw5jShvO5ICIOCAiDoiIAyLigIg4ICIOiIgDIuKAiDgg\nIg6IiAOiEn+zz75vP/+s/ubH11sVa2ZZ1pLKr2DQ+CHh5l6vnN16jTVDltVIRON3NNTxshJyiuE301sz8PZn1/RSQRzuRx5+Y41b\nOio9johNPLyLxpoRy5bfR9FxRG/fzh011oxetvA+io4DvsqNI/FZtXl3jTUTly15eJQbB9wRB0TEARFxQEQcEBEHROXGkfjTqc27\na6yZuGzJP6ctNw64KzqO6GfVzh011oxetuSxMRQexxC1fYd30VgzYtnCyxjKj2M4uYmBN9ZYU+mWjiqIY3A9co15UEUZQ0UfE3zg\nM6SbND4mWF8c2NTvZ0jhgjggIg6IiAMi4oCIOCAiDoiIAyLigIg4ICIOiFTi0Pg+P3YobTiTAyLigIg4INKKg8sOM3pbzeSASDEO\nhocB1U1mckCkGwfDQ5X29jI5IFKPg+GhxGBjLSYHfWRns6VGLyv0kZHZZtpdc9BHFpbbaHpBSh+JjDfQ+t0KfUSz3zqHt7L0EcFl\n01T+I3Ug/r91CMfnkmccMxKRuI9Y/zhmJLLknsWslDiW+gylkCCWSoxjk2oxBR5MCfjBG2WIeo+DMnZ0HQdl7Os3Dso41GkclBGi\nxzgoI1B3cVBGuL7ioIxTOoqDMs7qJQ7KiNBFHJQRp/04KCNa43FQRoqW46CMRM3GQRnp2oyDMrJoMA7KyKW1OCgjo6bioIy82omD\nMrJrJA7K0NBCHJSh5DJNd+/HkIQy9NQ9OShDVcVxUIa2WuOgDANVxkEZNi7DMNR1TUoZNqbpXtnkoAxLNcVBGcaebreX+U/jeHV9\nJCjIfKVR0+SAsfc46roshZ5HCUwOiP6Lg+GBZQNMDojWcTA8erY6fSYHRBtxMDz69PHctycHffRm88R5WYE4C8Q4GB7Ymxz00YOd\nUz54WaGPtu2f7/E1B3206vBkgy5I6aM9IWca+m6FPloSeJon3srSRwOm6R5+jue+z3FqaZTm7NnFfBOMPmoUcWrPKV+Jj51WIfrJ\nnPTtc0ZI4RIvAyInx/LLD4yQ8mR53qbGMXs8FCpxl3Gc54njgUq8aLzE/wUrJKsUNz4/FwAAAABJRU5ErkJggg=='.replace(/\n/g, '');

export function onRequest() {
  const binary = atob(BASE64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Response(bytes, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable'
    }
  });
}
