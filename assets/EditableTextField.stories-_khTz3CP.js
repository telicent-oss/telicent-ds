import{r as a,a as n}from"./iframe-03VLG_Rg.js";import{i as o}from"./UserProfileContent-DwkPbgsA.js";import"./preload-helper-Dp1pzeXC.js";import"./Button-DltQhtfN.js";import"./clsx-B-dksMZM.js";import"./styled-ri-HvmIu.js";import"./extendSxProp-B5ASPSgK.js";import"./composeClasses-fLhin0tj.js";import"./ButtonBase-DOnODDda.js";import"./TransitionGroupContext-BTISXi-7.js";import"./MapToggleButtonPresentational-BcosjKZq.js";import"./Remove-DP9oXhxC.js";import"./createSvgIcon-BVQvZ-ug.js";import"./SvgIcon-DtCzZ72L.js";import"./IconButton-DMWTM9Au.js";import"./Paper-HcWyL9xb.js";import"./Box-CtVdMl0o.js";import"./XIcon-BS1SgDFS.js";import"./Stack-CuLklK39.js";import"./styled-Dz1RwuTs.js";import"./createStyled-C44oruMS.js";import"./useThemeProps-CZSzWHDW.js";import"./Typography-mr3VnuX0.js";import"./Box-Dw5K-ouC.js";import"./Container-BYu4xJ_v.js";import"./FlexBox-CmkMneTT.js";import"./Brand-DZIbDsne.js";import"./IconButton-DXWcReoP.js";import"./LinkButton-BXmcA1FH.js";import"./AppInfoRow-D7tG9nWG.js";import"./_IconPopover-CNwAMa2l.js";import"./Popover-DKsgLPTL.js";import"./utils-D0JlyUUA.js";import"./index-9gEDTA0K.js";import"./index-BvjDeEcP.js";import"./Modal-CMx5ox7b.js";import"./ownerDocument-DW-IO8s5.js";import"./createChainedFunction-BO_9K8Jh.js";import"./resolveComponentProps-C5R7PzBs.js";import"./useSlotProps-Bv6v-i_Y.js";import"./InfoIcon-LnJs48H6.js";import"./Text-DNhFq1X9.js";import"./AppSettings-CYhQrSkJ.js";import"./CogIcon-ccKH5cZ3.js";import"./Badge-DkSCErJx.js";import"./Badge-BoLuTwlT.js";import"./Chip-GqJKLtSn.js";import"./Chip-DAmuoYI3.js";import"./Divider-5-nyqJAF.js";import"./Divider-DaJNk7jK.js";import"./dividerClasses-B8n7Wk5u.js";import"./ThemeSwitchRow-CoORBD42.js";import"./Skeleton-rvKt_fj2.js";import"./Skeleton-ZMNyS4Wt.js";import"./TextField-DU0o-6Yl.js";import"./useFormControl-DFMV26_0.js";import"./FormControl-BXxjuKxf.js";import"./ListContext-DSTfMLfC.js";import"./useControlled-DxODkcdE.js";import"./FormHelperText-DMb__S4R.js";import"./MenuItem-DFlc4zzg.js";import"./ExpandMoreIcon-DbLUmMPV.js";import"./ListItem-BrVUfxI4.js";import"./Toolbar-BgWZWpdT.js";import"./Close-DiFcxPt5.js";import"./Popper-C1HKLk2L.js";import"./FormControlLabel-CnrBwSjJ.js";import"./Edit-B36anx_8.js";import"./SvgIcon-NMXUfgSS.js";import"./TableRow-CapUuiXo.js";import"./TableCell-Dkm_dz70.js";import"./TreeView-BSTUHLOo.js";import"./useThemeProps-BPPSY1SD.js";import"./index-DXho7q2L.js";import"./Collapse-vPAuuoOL.js";import"./Dialog-BPRMNO_0.js";import"./DialogContent-Co66wqtR.js";import"./Alert-DKwKn9hQ.js";import"./useSlot-Dmt-acI2.js";import"./LinearProgress-D7_U6Egc.js";import"./LinearProgress-Dt0whObK.js";import"./Spinner-1pVu83lm.js";import"./CircularProgress-ByRUgN6K.js";import"./TextField-BPc5_Xa8.js";import"./FormControl-BB33NwLP.js";import"./FormHelperText-DG5d0Xwq.js";import"./LabeledSwitch-CEnZ7_jz.js";import"./Switch-BELrmvZO.js";import"./Switch-Ck-ZUe3l.js";import"./RadioGroup-gXEFJjDf.js";import"./ToggleButton-DRgLmiXS.js";import"./ToggleButton-BFaxPpbC.js";import"./ToggleButtonGroup-CbFxadEO.js";import"./MenuItem-y7M3l5c4.js";import"./Tabs-D7b7hM8G.js";import"./AccordionSummary-C7ll5TCJ.js";import"./Paper-BKRP_d9_.js";import"./ErrorFallback-CS41tSt5.js";import"./ErrorFallbackText-Bv4Sq3SP.js";import"./ErrorFallbackWrapper-4KJJkmnx.js";const St={title:"Inputs/Editable TextField",component:o,tags:["autodocs"],parameters:{docs:{description:{component:`
A text display that can seamlessly switch between **read-only** and **edit** modes, ideal for inline editing in forms, tables, or profile pages.  

---

**How it works:**
1. In read-only mode, the current value is shown as text alongside an **edit** (pencil) icon.
2. Click the pencil icon to switch to edit mode, revealing a standard MUI \`<TextField>\` pre-filled with the current value.
3. Type your changes, then:
   - Click the **check** icon to save, triggering the \`onSave\` callback.
   - Click the **clear** icon to cancel and revert to the original value.

---

**Key Features:**
- Fully controlled via the \`value\` and \`onSave\` props.
- Inherits all standard MUI \`TextField\` props, allowing customization of width, placeholder, size, variant, and more.
- Works with any parent state management — simply update the \`value\` in \`onSave\` to persist changes.

---

**Props:**
- \`value: string\` — The current displayed text.
- \`onSave: (value: string) => void\` — Called when the user saves a new value.
- *(...plus all standard MUI \`TextFieldProps\`)*

**Tip:** Pass \`sx\` or \`style\` to control width, max-width, or other layout properties.

\`\`\`tsx
 const [value, setValue] = useState("");

<EditableTextField value={value} onSave={setValue} label="test input" />
\`\`\`
        `}}}},i={render:()=>{const[e,t]=a.useState("Click the pencil to edit");return n(o,{value:e,onSave:t,label:"test input"})}},l={render:()=>{const[e,t]=a.useState("This is a longer paragraph of editable text that shows how the component handles more content. Edit me!");return n(o,{value:e,onSave:r=>{t(r)},label:"long input text",fullWidth:!0})}},s={render:()=>{const[e,t]=a.useState("Edit me!");return n(o,{value:e,onSave:r=>{t(r)},label:"long input text",sx:{width:"250px"}})}},p={render:()=>{const[e,t]=a.useState("Edit me!");return n(o,{value:e,onSave:r=>{t(r)},label:"long input text",error:!0,errorText:"Something went wrong!"})}},m={render:()=>{const[e,t]=a.useState("");return n(o,{value:e,onSave:r=>{t(r)},label:"This is an empty field",helperText:"This is a helper text, that will show on the input field as long as there are no errorText"})}},Tt=["Basic","FullWidth","CustomWidth","WithErrorText","NoInitialValue"];var d,h,c;i.parameters={...i.parameters,docs:{...(d=i.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState("Click the pencil to edit");
    return <EditableTextField value={value} onSave={setValue} label="test input" />;
  }
}`,...(c=(h=i.parameters)==null?void 0:h.docs)==null?void 0:c.source}}};var g,v,x;l.parameters={...l.parameters,docs:{...(g=l.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState("This is a longer paragraph of editable text that shows how the component handles more content. Edit me!");
    const handleChange = (newValue: string) => {
      setValue(newValue);
    };
    return <EditableTextField value={value} onSave={handleChange} label="long input text" fullWidth />;
  }
}`,...(x=(v=l.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var w,S,T;s.parameters={...s.parameters,docs:{...(w=s.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState("Edit me!");
    const handleChange = (newValue: string) => {
      setValue(newValue);
    };
    return <EditableTextField value={value} onSave={handleChange} label="long input text" sx={{
      width: "250px"
    }} />;
  }
}`,...(T=(S=s.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};var V,b,C;p.parameters={...p.parameters,docs:{...(V=p.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState("Edit me!");
    const handleChange = (newValue: string) => {
      setValue(newValue);
    };
    return <EditableTextField value={value} onSave={handleChange} label="long input text" error={true} errorText="Something went wrong!" />;
  }
}`,...(C=(b=p.parameters)==null?void 0:b.docs)==null?void 0:C.source}}};var E,f,y;m.parameters={...m.parameters,docs:{...(E=m.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState<string>("");
    const handleChange = (newValue: string) => {
      setValue(newValue);
    };
    return <EditableTextField value={value} onSave={handleChange} label="This is an empty field" helperText="This is a helper text, that will show on the input field as long as there are no errorText" />;
  }
}`,...(y=(f=m.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as Basic,s as CustomWidth,l as FullWidth,m as NoInitialValue,p as WithErrorText,Tt as __namedExportsOrder,St as default};
