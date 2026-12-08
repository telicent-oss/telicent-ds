import{r as l,b as p,a as s}from"./iframe-03VLG_Rg.js";import{f as H}from"./figmaDesign-CKKXRVNK.js";import{g as i}from"./UserProfileContent-DwkPbgsA.js";import"./preload-helper-Dp1pzeXC.js";import"./Button-DltQhtfN.js";import"./clsx-B-dksMZM.js";import"./styled-ri-HvmIu.js";import"./extendSxProp-B5ASPSgK.js";import"./composeClasses-fLhin0tj.js";import"./ButtonBase-DOnODDda.js";import"./TransitionGroupContext-BTISXi-7.js";import"./MapToggleButtonPresentational-BcosjKZq.js";import"./Remove-DP9oXhxC.js";import"./createSvgIcon-BVQvZ-ug.js";import"./SvgIcon-DtCzZ72L.js";import"./IconButton-DMWTM9Au.js";import"./Paper-HcWyL9xb.js";import"./Box-CtVdMl0o.js";import"./XIcon-BS1SgDFS.js";import"./Stack-CuLklK39.js";import"./styled-Dz1RwuTs.js";import"./createStyled-C44oruMS.js";import"./useThemeProps-CZSzWHDW.js";import"./Typography-mr3VnuX0.js";import"./Box-Dw5K-ouC.js";import"./Container-BYu4xJ_v.js";import"./FlexBox-CmkMneTT.js";import"./Brand-DZIbDsne.js";import"./IconButton-DXWcReoP.js";import"./LinkButton-BXmcA1FH.js";import"./AppInfoRow-D7tG9nWG.js";import"./_IconPopover-CNwAMa2l.js";import"./Popover-DKsgLPTL.js";import"./utils-D0JlyUUA.js";import"./index-9gEDTA0K.js";import"./index-BvjDeEcP.js";import"./Modal-CMx5ox7b.js";import"./ownerDocument-DW-IO8s5.js";import"./createChainedFunction-BO_9K8Jh.js";import"./resolveComponentProps-C5R7PzBs.js";import"./useSlotProps-Bv6v-i_Y.js";import"./InfoIcon-LnJs48H6.js";import"./Text-DNhFq1X9.js";import"./AppSettings-CYhQrSkJ.js";import"./CogIcon-ccKH5cZ3.js";import"./Badge-DkSCErJx.js";import"./Badge-BoLuTwlT.js";import"./Chip-GqJKLtSn.js";import"./Chip-DAmuoYI3.js";import"./Divider-5-nyqJAF.js";import"./Divider-DaJNk7jK.js";import"./dividerClasses-B8n7Wk5u.js";import"./ThemeSwitchRow-CoORBD42.js";import"./Skeleton-rvKt_fj2.js";import"./Skeleton-ZMNyS4Wt.js";import"./TextField-DU0o-6Yl.js";import"./useFormControl-DFMV26_0.js";import"./FormControl-BXxjuKxf.js";import"./ListContext-DSTfMLfC.js";import"./useControlled-DxODkcdE.js";import"./FormHelperText-DMb__S4R.js";import"./MenuItem-DFlc4zzg.js";import"./ExpandMoreIcon-DbLUmMPV.js";import"./ListItem-BrVUfxI4.js";import"./Toolbar-BgWZWpdT.js";import"./Close-DiFcxPt5.js";import"./Popper-C1HKLk2L.js";import"./FormControlLabel-CnrBwSjJ.js";import"./Edit-B36anx_8.js";import"./SvgIcon-NMXUfgSS.js";import"./TableRow-CapUuiXo.js";import"./TableCell-Dkm_dz70.js";import"./TreeView-BSTUHLOo.js";import"./useThemeProps-BPPSY1SD.js";import"./index-DXho7q2L.js";import"./Collapse-vPAuuoOL.js";import"./Dialog-BPRMNO_0.js";import"./DialogContent-Co66wqtR.js";import"./Alert-DKwKn9hQ.js";import"./useSlot-Dmt-acI2.js";import"./LinearProgress-D7_U6Egc.js";import"./LinearProgress-Dt0whObK.js";import"./Spinner-1pVu83lm.js";import"./CircularProgress-ByRUgN6K.js";import"./TextField-BPc5_Xa8.js";import"./FormControl-BB33NwLP.js";import"./FormHelperText-DG5d0Xwq.js";import"./LabeledSwitch-CEnZ7_jz.js";import"./Switch-BELrmvZO.js";import"./Switch-Ck-ZUe3l.js";import"./RadioGroup-gXEFJjDf.js";import"./ToggleButton-DRgLmiXS.js";import"./ToggleButton-BFaxPpbC.js";import"./ToggleButtonGroup-CbFxadEO.js";import"./MenuItem-y7M3l5c4.js";import"./Tabs-D7b7hM8G.js";import"./AccordionSummary-C7ll5TCJ.js";import"./Paper-BKRP_d9_.js";import"./ErrorFallback-CS41tSt5.js";import"./ErrorFallbackText-Bv4Sq3SP.js";import"./ErrorFallbackWrapper-4KJJkmnx.js";const zt={title:"Inputs/Autocomplete",component:i,tags:["autodocs"],parameters:{...H("https://www.figma.com/design/DTHPiGn1VDLvUpiuxSqC0h/MUI-for-Figma-Material-UI-v5.16.0?node-id=6046-4249&t=jap5NMqoYYKJjVJz-4"),docs:{description:{component:`
A Design System wrapper around MUI **Autocomplete** that follows **MUI’s expected value model**.

---

## How MUI expects Autocomplete to work

MUI Autocomplete is designed to be controlled using the **actual option object(s)**, not just an id.

- **Single select**: \`value\` should be \`Option | null\`
- **Multi select**: \`value\` should be \`Option[]\` and you set \`multiple\`

This is important because MUI needs the full option object to:
- Render the selected label(s) correctly
- Match options to selected values (using \`isOptionEqualToValue\`)
- Render tags (chips) in \`multiple\` mode
- Handle keyboard interactions and deletion (tag props)

This wrapper keeps that model so you don’t have to do id-to-option mapping inside the component.

---

## Controlled usage in apps

### Single select
Store the selected **Option** (or \`null\`) in state:

\`\`\`tsx
const [country, setCountry] = useState<Option | null>(null);

<Autocomplete
  label="Country"
  options={options}
  value={country}
  onChange={setCountry}
/>
\`\`\`

### Multi select (chips)
Store an array of **Option**:

\`\`\`tsx
const [countries, setCountries] = useState<Option[]>([]);

<Autocomplete
  multiple
  label="Countries"
  options={options}
  value={countries}
  onChange={setCountries}
/>
\`\`\`

### If your app stores ids (e.g. in a form)
Keep this component MUI-native, and map at the app layer:

\`\`\`tsx
// app stores countryCode: string | null
const selected = options.find(o => o.value === countryCode) ?? null;

<Autocomplete
  label="Country"
  options={options}
  value={selected}
  onChange={(opt) => setCountryCode(opt?.value ?? null)}
/>
\`\`\`

This keeps the DS component simple while still supporting id-based form state.

---

## Props
- \`label: string\` — Input label.
- \`options: Option[]\` — Array of \`{ label; value; icon? }\`.
- **Single mode**
  - \`value: Option | null\`
  - \`onChange: (value: Option | null) => void\`
- **Multiple mode**
  - \`multiple: true\`
  - \`value: Option[]\`
  - \`onChange: (value: Option[]) => void\`
- \`placeholder?: string\`
- \`disabled?: boolean\`
- \`error?: boolean\`
- \`helperText?: string\`
- \`fullWidth?: boolean\` (default \`true\`)
- \`size?: "small" | "medium"\` (default \`"small"\`)
        `}}}},q=e=>new Promise(t=>setTimeout(t,e)),r=[{label:"Afghanistan",value:"AF"},{label:"Albania",value:"AL"},{label:"Algeria",value:"DZ"},{label:"Andorra",value:"AD"},{label:"Angola",value:"AO"},{label:"Argentina",value:"AR"},{label:"Armenia",value:"AM"},{label:"Australia",value:"AU"},{label:"Austria",value:"AT"},{label:"Azerbaijan",value:"AZ"}],u={render:()=>{const[e,t]=l.useState(null);return s(i,{label:"Select country",value:e,onChange:t,options:r,placeholder:"Start typing…"})}},c={render:()=>{const[e,t]=l.useState(r.find(o=>o.value==="AT")??null);return s(i,{label:"Select country",value:e,onChange:t,options:r})}},m={render:()=>{const[e,t]=l.useState(null);return s(i,{label:"Country",value:e,onChange:t,options:r,helperText:"Pick your country of residence",placeholder:"Search countries"})}},d={render:()=>{const[e]=l.useState(r.find(t=>t.value==="AU")??null);return s(i,{label:"Country",value:e,onChange:()=>{},options:r,disabled:!0})}},v={render:()=>{const[e,t]=l.useState([]),[o,n]=l.useState(null),[a,y]=l.useState(!1),$=async()=>{y(!0),await q(900),t(r),y(!1)};return p("div",{style:{display:"grid",gap:12,maxWidth:420},children:[s(i,{label:"Country (async)",options:e,value:o,onChange:n,placeholder:a?"Loading…":"Start typing…",disabled:a,loading:a,onOpen:()=>{e.length===0&&!a&&$()},noOptionsText:a?"Fetching countries…":"No matches"}),p("div",{style:{fontSize:12,opacity:.8},children:["Selected: ",o?`${o.label} (${o.value})`:"—"]})]})}},g={render:()=>{const[e,t]=l.useState("AT"),o=r.find(n=>n.value===e)??null;return p("div",{style:{display:"grid",gap:12,maxWidth:420},children:[s(i,{label:"Country (form stores id)",options:r,value:o,onChange:n=>t((n==null?void 0:n.value)??null),placeholder:"Start typing…"}),p("div",{style:{fontSize:12,opacity:.8},children:["Form value (id): ",e??"—"]})]})}},h={render:()=>{const[e,t]=l.useState([]),o=3;return p("div",{style:{display:"grid",gap:12,maxWidth:520},children:[s(i,{multiple:!0,label:`Pick up to ${o} countries`,options:r,value:e,onChange:t,placeholder:"Choose…",getOptionDisabled:n=>e.length>=o&&!e.some(a=>a.value===n.value)}),p("div",{style:{fontSize:12,opacity:.8},children:["Selected (",e.length,"/",o,"): ",e.length?e.map(n=>n.label).join(", "):"—"]})]})}},Pt=["Basic","Preselected","WithHelperText","Disabled","AsyncLoading","StoresIdInFormState","MultiSelectWithLimit"];var S,b,C;u.parameters={...u.parameters,docs:{...(S=u.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<Option | null>(null);
    return <Autocomplete label="Select country" value={value} onChange={setValue} options={countryOptions} placeholder="Start typing…" />;
  }
}`,...(C=(b=u.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var f,A,O;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<Option | null>(countryOptions.find(o => o.value === "AT") ?? null);
    return <Autocomplete label="Select country" value={value} onChange={setValue} options={countryOptions} />;
  }
}`,...(O=(A=c.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};var x,T,V;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<Option | null>(null);
    return <Autocomplete label="Country" value={value} onChange={setValue} options={countryOptions} helperText="Pick your country of residence" placeholder="Search countries" />;
  }
}`,...(V=(T=m.parameters)==null?void 0:T.docs)==null?void 0:V.source}}};var M,w,I;d.parameters={...d.parameters,docs:{...(M=d.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => {
    const [value] = useState<Option | null>(countryOptions.find(o => o.value === "AU") ?? null);
    return <Autocomplete label="Country" value={value} onChange={() => {}} options={countryOptions} disabled />;
  }
}`,...(I=(w=d.parameters)==null?void 0:w.docs)==null?void 0:I.source}}};var L,U,D;v.parameters={...v.parameters,docs:{...(L=v.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => {
    const [options, setOptions] = useState<Option[]>([]);
    const [value, setValue] = useState<Option | null>(null);
    const [loading, setLoading] = useState(false);
    const load = async () => {
      setLoading(true);
      await wait(900);
      setOptions(countryOptions);
      setLoading(false);
    };
    return <div style={{
      display: "grid",
      gap: 12,
      maxWidth: 420
    }}>
        <Autocomplete label="Country (async)" options={options} value={value} onChange={setValue} placeholder={loading ? "Loading…" : "Start typing…"} disabled={loading} loading={loading} onOpen={() => {
        if (options.length === 0 && !loading) void load();
      }} noOptionsText={loading ? "Fetching countries…" : "No matches"} />

        <div style={{
        fontSize: 12,
        opacity: 0.8
      }}>Selected: {value ? \`\${value.label} (\${value.value})\` : "—"}</div>
      </div>;
  }
}`,...(D=(U=v.parameters)==null?void 0:U.docs)==null?void 0:D.source}}};var W,j,z;g.parameters={...g.parameters,docs:{...(W=g.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => {
    // what a form library often stores
    const [countryCode, setCountryCode] = useState<string | null>("AT");
    const selected = countryOptions.find(o => o.value === countryCode) ?? null;
    return <div style={{
      display: "grid",
      gap: 12,
      maxWidth: 420
    }}>
        <Autocomplete label="Country (form stores id)" options={countryOptions} value={selected} onChange={opt => setCountryCode(opt?.value ?? null)} placeholder="Start typing…" />

        <div style={{
        fontSize: 12,
        opacity: 0.8
      }}>Form value (id): {countryCode ?? "—"}</div>
      </div>;
  }
}`,...(z=(j=g.parameters)==null?void 0:j.docs)==null?void 0:z.source}}};var P,k,F;h.parameters={...h.parameters,docs:{...(P=h.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => {
    const [values, setValues] = useState<Option[]>([]);
    const limit = 3;
    return <div style={{
      display: "grid",
      gap: 12,
      maxWidth: 520
    }}>
        <Autocomplete multiple label={\`Pick up to \${limit} countries\`} options={countryOptions} value={values} onChange={setValues} placeholder="Choose…" getOptionDisabled={opt => values.length >= limit && !values.some(v => v.value === opt.value)} />

        <div style={{
        fontSize: 12,
        opacity: 0.8
      }}>
          Selected ({values.length}/{limit}): {values.length ? values.map(v => v.label).join(", ") : "—"}
        </div>
      </div>;
  }
}`,...(F=(k=h.parameters)==null?void 0:k.docs)==null?void 0:F.source}}};export{v as AsyncLoading,u as Basic,d as Disabled,h as MultiSelectWithLimit,c as Preselected,g as StoresIdInFormState,m as WithHelperText,Pt as __namedExportsOrder,zt as default};
