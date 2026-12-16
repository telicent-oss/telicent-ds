import{O as A,P as O,Q as C,r as E,b as T,a as g,F as I}from"./iframe-Ch_gnsCG.js";import{O as n,A as _,L as a,b as D}from"./loaderMarkup-CyHZiiTj.js";import"./preload-helper-Dp1pzeXC.js";const y='-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',c=(e,t,o)=>{if(typeof e!="string")throw new Error(`app-loader: ${o} has no ${t}`);return e},f=(e,t)=>{var m,h;const o=t?A(e):O(e),l=o==null?void 0:o.primary;return{background:c((m=o==null?void 0:o.background)==null?void 0:m.default,"background.default",e),text:c((h=o==null?void 0:o.text)==null?void 0:h.primary,"text.primary",e),logo:c(l&&"main"in l?l.main:void 0,"primary.main",e)}},M=e=>({dark:f(e,!0),light:f(e,!1)}),P=`
#${a} path {
  fill-opacity: 0;
  animation: 3.6s ease-in-out infinite;
  animation-delay: var(--logo-animation-delay, 0s);
}
#${a} .line1 { animation-name: initial-overlay-fade-1; }
#${a} .line2 { animation-name: initial-overlay-fade-2; }
#${a} .line3 { animation-name: initial-overlay-fade-3; }
@keyframes initial-overlay-fade-1 {
  0% { fill-opacity: 0; } 20% { fill-opacity: 1; } 77% { fill-opacity: 1; } 100% { fill-opacity: 0; }
}
@keyframes initial-overlay-fade-3 {
  0% { fill-opacity: 0; } 20% { fill-opacity: 0; } 40% { fill-opacity: 1; } 77% { fill-opacity: 1; } 100% { fill-opacity: 0; }
}
@keyframes initial-overlay-fade-2 {
  0% { fill-opacity: 0; } 40% { fill-opacity: 0; } 60% { fill-opacity: 1; } 77% { fill-opacity: 1; } 100% { fill-opacity: 0; }
}`,F=({dark:e,light:t})=>`
html, body { background-color: ${e.background}; margin: 0; }
body { padding: 0; }
html[data-theme="light"], html[data-theme="light"] body { background-color: ${t.background}; }`,K=({dark:e,light:t})=>`
#${n} {
  /* 100vw/100vh, not inset: 0. inset shrinks when a scrollbar gutter appears and the logo shifts. */
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  /* px so a later html font-size rule can't move the text. */
  gap: 16px;
  background-color: ${e.background};
  color: ${e.text};
  font-family: ${y};
  transition: opacity 400ms ease;
}
/* !important: CssBaseline's body/p rules load later and win on equal specificity. */
#${n} p {
  margin: 0 !important;
  font-family: ${y} !important;
  font-size: 16px !important;
  font-weight: 400 !important;
  line-height: 24px !important;
  letter-spacing: normal !important;
  -webkit-font-smoothing: antialiased !important;
  -moz-osx-font-smoothing: grayscale !important;
}
body.${_} #${n} { opacity: 0; pointer-events: none; }
#${a} { color: ${e.logo}; }
[data-theme="light"] #${n} { background-color: ${t.background}; color: ${t.text}; }
[data-theme="light"] #${a} { color: ${t.logo}; }
${P}`,G=e=>{const t=M(e);return F(t)+K(t)},d="Loading…",p="Logging you in…",R=({theme:e,mode:t,message:o})=>(E.useEffect(()=>(document.documentElement.dataset.theme=t,()=>{delete document.documentElement.dataset.theme}),[t]),T(I,{children:[g("style",{children:G(e)}),g("div",{id:n,"aria-live":"polite",dangerouslySetInnerHTML:{__html:D(o)}})]})),B={title:"Feedback/AppLoader",component:R,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{story:{inline:!1,iframeHeight:320},description:{component:`
The loading screen every app shows before React mounts. It ships as a Vite plugin, not a component, because it has to paint from the first byte of HTML, before the bundle loads.

---

### The opinion

- **Dark unless the user chose light.** The head script reads \`modeStorageKey\` from localStorage and goes light only when it holds \`"light"\`. It never follows \`prefers-color-scheme\`, so nobody gets a bright screen they didn't ask for.
- **Colours come from the palette.** \`background.default\`, \`text.primary\` and \`primary.main\` for the app's theme in each mode. Apps hold no hex values.
- **Scripts are files, never inline.** App CSPs are \`script-src 'self'\`. The plugin emits content-hashed scripts and inlines only the CSS.

---

### Handoff contract

Remove the overlay by adding the \`app-ready\` class to \`<body>\` once the app is ready. It fades out over 400ms. The ids \`initial-overlay\`, \`initial-overlay-logo\` and \`initial-overlay-message\` are stable.

Apps that switch mode at runtime should keep \`<html data-theme>\` in step with their stored value.

---

### Defaults

- Message: "${d}", or "${p}" on any path containing \`/callback\`.
- Logo animation: 3.6s cycle, resumed across the \`/callback\` → \`/\` full-page navigation.
- Fonts: system stack only. Figtree's late swap made the text twitch.

---

### When to use it

Every Telicent app. Delete any hand-written overlay markup, inline styles and \`public/loading-overlay-*.js\` from \`index.html\` when adopting it.

\`\`\`ts
// vite.config.ts
import { appLoader } from "@telicent-oss/ds/app-loader";

export default defineConfig({
  plugins: [react(), appLoader({ theme: "GraphOrange", modeStorageKey: "graph.themeMode" })],
});
\`\`\`
`}}},argTypes:{theme:{control:"select",options:C.options,description:"Plugin option `theme`. Match the app's `UIThemeProvider`."},mode:{control:"inline-radio",options:["dark","light"],description:"What the head script resolves from `modeStorageKey`. Dark unless the user stored light."},message:{control:"select",options:[d,p],description:"Set by the message script from the URL. Not a plugin option."}},args:{theme:"GraphOrange",mode:"dark",message:d}},r={parameters:{docs:{description:{story:"The default. Shown whenever no light preference is stored."}}}},i={args:{mode:"light"},parameters:{docs:{description:{story:'Shown only when `modeStorageKey` holds `"light"`. The logo keeps the brand colour.'}}}},s={args:{message:p},parameters:{docs:{description:{story:"On `/callback`, while the OAuth redirect completes."}}}},H=["Dark","Light","LoggingIn"];var u,b,v;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "The default. Shown whenever no light preference is stored."
      }
    }
  }
}`,...(v=(b=r.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var k,S,w;i.parameters={...i.parameters,docs:{...(k=i.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    mode: "light"
  },
  parameters: {
    docs: {
      description: {
        story: "Shown only when \`modeStorageKey\` holds \`\\"light\\"\`. The logo keeps the brand colour."
      }
    }
  }
}`,...(w=(S=i.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};var L,$,x;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    message: CALLBACK_MESSAGE
  },
  parameters: {
    docs: {
      description: {
        story: "On \`/callback\`, while the OAuth redirect completes."
      }
    }
  }
}`,...(x=($=s.parameters)==null?void 0:$.docs)==null?void 0:x.source}}};export{r as Dark,i as Light,s as LoggingIn,H as __namedExportsOrder,B as default};
