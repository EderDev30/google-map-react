## Enviar data con postMessage 　

PostMessage permite la comunicacion entre el contenedor padre y el iframe.
<br />
La forma de identificar los datos que se envian es con el type.
<br />
Leer sobre [postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage "postMessage")

#### Contenedor Padre

```tsx
export default function Example() {
  const iframeExample = useRef<HTMLIFrameElement>(null);
  const [idCia, setIdCia] = useState("");
  const [idOfi, setIdOfi] = useState("");

  const setCiaOfi = (cia: string, ofi: string) => {
    setIdCia(cia);
    setIdOfi(ofi);
  };

  const handleIframeLoad = () => {
    iframeExample.current?.contentWindow?.postMessage(
      {
        type: "iframe-example-data",
        message: JSON.stringify({ idCia, idOfi }),
      },
      "*"
    );
  };

  return (
    <div className="container-iframe-example">
      <iframe
        ref={iframeExample}
        className="responsive-iframe-example"
        title="example"
        src="https://example.com/"
        onLoad={handleIframeLoad}
      ></iframe>
    </div>
  );
}
```

#### Iframe

En el archivo **App.tsx** del proyecto Google Map Test

```tsx
export const App = () => {
  // This hook is listening an event that came from the Iframe
  useEffect(() => {
    const handler = (ev: MessageEvent<{ type: string; message: string }>) => {
      if (typeof ev.data !== "object") return;
      if (!ev.data.type) return;
      if (ev.data.type !== "iframe-example-data") return;
      if (!ev.data.message) return;

      const exampleData = JSON.parse(ev.data.message);

      localStorage.setItem("idCia", exampleData.idCia);
      localStorage.setItem("idOfi", exampleData.idOfi);
    };

    window.addEventListener("message", handler);

    // Don't forget to remove addEventListener
    return () => window.removeEventListener("message", handler);
  }, []);
};
```
