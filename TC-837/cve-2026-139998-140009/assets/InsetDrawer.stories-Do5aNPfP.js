import{a as r,R as x,b as C,F as v}from"./iframe-03VLG_Rg.js";import{y as b,z as k,G as B,H as R}from"./UserProfileContent-DwkPbgsA.js";import{B as i}from"./Box-CtVdMl0o.js";import"./preload-helper-Dp1pzeXC.js";import"./Button-DltQhtfN.js";import"./clsx-B-dksMZM.js";import"./styled-ri-HvmIu.js";import"./extendSxProp-B5ASPSgK.js";import"./composeClasses-fLhin0tj.js";import"./ButtonBase-DOnODDda.js";import"./TransitionGroupContext-BTISXi-7.js";import"./MapToggleButtonPresentational-BcosjKZq.js";import"./Remove-DP9oXhxC.js";import"./createSvgIcon-BVQvZ-ug.js";import"./SvgIcon-DtCzZ72L.js";import"./IconButton-DMWTM9Au.js";import"./Paper-HcWyL9xb.js";import"./XIcon-BS1SgDFS.js";import"./Stack-CuLklK39.js";import"./styled-Dz1RwuTs.js";import"./createStyled-C44oruMS.js";import"./useThemeProps-CZSzWHDW.js";import"./Typography-mr3VnuX0.js";import"./Box-Dw5K-ouC.js";import"./Container-BYu4xJ_v.js";import"./FlexBox-CmkMneTT.js";import"./Brand-DZIbDsne.js";import"./IconButton-DXWcReoP.js";import"./LinkButton-BXmcA1FH.js";import"./AppInfoRow-D7tG9nWG.js";import"./_IconPopover-CNwAMa2l.js";import"./Popover-DKsgLPTL.js";import"./utils-D0JlyUUA.js";import"./index-9gEDTA0K.js";import"./index-BvjDeEcP.js";import"./Modal-CMx5ox7b.js";import"./ownerDocument-DW-IO8s5.js";import"./createChainedFunction-BO_9K8Jh.js";import"./resolveComponentProps-C5R7PzBs.js";import"./useSlotProps-Bv6v-i_Y.js";import"./InfoIcon-LnJs48H6.js";import"./Text-DNhFq1X9.js";import"./AppSettings-CYhQrSkJ.js";import"./CogIcon-ccKH5cZ3.js";import"./Badge-DkSCErJx.js";import"./Badge-BoLuTwlT.js";import"./Chip-GqJKLtSn.js";import"./Chip-DAmuoYI3.js";import"./Divider-5-nyqJAF.js";import"./Divider-DaJNk7jK.js";import"./dividerClasses-B8n7Wk5u.js";import"./ThemeSwitchRow-CoORBD42.js";import"./Skeleton-rvKt_fj2.js";import"./Skeleton-ZMNyS4Wt.js";import"./TextField-DU0o-6Yl.js";import"./useFormControl-DFMV26_0.js";import"./FormControl-BXxjuKxf.js";import"./ListContext-DSTfMLfC.js";import"./useControlled-DxODkcdE.js";import"./FormHelperText-DMb__S4R.js";import"./MenuItem-DFlc4zzg.js";import"./ExpandMoreIcon-DbLUmMPV.js";import"./ListItem-BrVUfxI4.js";import"./Toolbar-BgWZWpdT.js";import"./Close-DiFcxPt5.js";import"./Popper-C1HKLk2L.js";import"./FormControlLabel-CnrBwSjJ.js";import"./Edit-B36anx_8.js";import"./SvgIcon-NMXUfgSS.js";import"./TableRow-CapUuiXo.js";import"./TableCell-Dkm_dz70.js";import"./TreeView-BSTUHLOo.js";import"./useThemeProps-BPPSY1SD.js";import"./index-DXho7q2L.js";import"./Collapse-vPAuuoOL.js";import"./Dialog-BPRMNO_0.js";import"./DialogContent-Co66wqtR.js";import"./Alert-DKwKn9hQ.js";import"./useSlot-Dmt-acI2.js";import"./LinearProgress-D7_U6Egc.js";import"./LinearProgress-Dt0whObK.js";import"./Spinner-1pVu83lm.js";import"./CircularProgress-ByRUgN6K.js";import"./TextField-BPc5_Xa8.js";import"./FormControl-BB33NwLP.js";import"./FormHelperText-DG5d0Xwq.js";import"./LabeledSwitch-CEnZ7_jz.js";import"./Switch-BELrmvZO.js";import"./Switch-Ck-ZUe3l.js";import"./RadioGroup-gXEFJjDf.js";import"./ToggleButton-DRgLmiXS.js";import"./ToggleButton-BFaxPpbC.js";import"./ToggleButtonGroup-CbFxadEO.js";import"./MenuItem-y7M3l5c4.js";import"./Tabs-D7b7hM8G.js";import"./AccordionSummary-C7ll5TCJ.js";import"./Paper-BKRP_d9_.js";import"./ErrorFallback-CS41tSt5.js";import"./ErrorFallbackText-Bv4Sq3SP.js";import"./ErrorFallbackWrapper-4KJJkmnx.js";const xe={title:"Component Library/InsetDrawer",component:b,tags:["autodocs"],parameters:{docs:{description:{component:"**Deprecated.** Use `Drawer` (Surfaces/Drawer), the controlled side sheet.\n\nPersistent drawer with toggle control. Communicates open state via callback.\n\nUse `useDrawer` hook and `DrawerPresentational` for imperative control."}}},argTypes:{drawerWidth:{control:{type:"number"},description:"Width in pixels"},onVisibilityChange:{action:"visibilityChanged"}}},e={args:{children:r(i,{p:2,children:"Drawer content"})}},o={args:{drawerWidth:200,children:r(i,{p:2,height:400,children:"Narrow drawer & custom PaperSx"}),PaperSx:{outline:"dashed 3px yellow",bgcolor:"dodgerblue"}}},t={name:"Presentational + useDrawer",parameters:{docs:{description:{story:"Demonstrates imperative API via `useDrawer` hook and `DrawerPresentational`."}}},render:()=>{const a=x.useRef(null),{toggleDrawer:s,drawerProps:p}=k({ref:a,initialOpen:!1});return C(v,{children:[r(R,{onClick:s,children:"Toggle Drawer"}),r(B,{...p,children:r(i,{p:2,children:"Controlled content"})})]})}},n={name:"Presentational + useDrawer: Imperative api only",parameters:{docs:{description:{story:"Demonstrates imperative API via `useDrawer` without a onToggle set (and thus no toggle button)."}}},render:()=>{const a=x.useRef(null),s=k({ref:a,initialOpen:!1}),{onToggle:p,...T}=s.drawerProps;return C(v,{children:[r(R,{onClick:p,children:"Toggle Drawer"}),r(B,{...T,children:r(i,{p:2,children:"Chevron hidden: onClick unset, so clicking does nothing"})})]})}},Ce=["Default","CustomWidth","PresentationalAndHook","ImperativeApi"];var m,l,c;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    children: <Box p={2}>Drawer content</Box>
  }
}`,...(c=(l=e.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var d,u,g;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    drawerWidth: 200,
    children: <Box p={2} height={400}>
        Narrow drawer & custom PaperSx
      </Box>,
    PaperSx: {
      outline: \`dashed 3px yellow\`,
      bgcolor: \`dodgerblue\`
    }
  }
}`,...(g=(u=o.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var w,h,D;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  name: "Presentational + useDrawer",
  parameters: {
    docs: {
      description: {
        story: \`Demonstrates imperative API via \\\`useDrawer\\\` hook and \\\`DrawerPresentational\\\`.\`
      }
    }
  },
  render: () => {
    // uses hook internally; no ref forwarding for presentational
    const ctrlRef = React.useRef<DrawerController>(null);
    const {
      toggleDrawer,
      drawerProps
    } = useDrawer({
      ref: ctrlRef,
      initialOpen: false
    });
    return <>
        <PrimaryButton onClick={toggleDrawer}>Toggle Drawer</PrimaryButton>

        <DrawerPresentational {...drawerProps}>
          <Box p={2}>Controlled content</Box>
        </DrawerPresentational>
      </>;
  }
}`,...(D=(h=t.parameters)==null?void 0:h.docs)==null?void 0:D.source}}};var P,f,y;n.parameters={...n.parameters,docs:{...(P=n.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: "Presentational + useDrawer: Imperative api only",
  parameters: {
    docs: {
      description: {
        story: \`Demonstrates imperative API via \\\`useDrawer\\\` without a onToggle set (and thus no toggle button).\`
      }
    }
  },
  render: () => {
    // uses hook internally; no ref forwarding for presentational
    const ctrlRef = React.useRef<DrawerController>(null);
    const drawer = useDrawer({
      ref: ctrlRef,
      initialOpen: false
    });
    const {
      onToggle,
      ...drawerPropsNoToggle
    } = drawer.drawerProps;
    return <>
        <PrimaryButton onClick={onToggle}>Toggle Drawer</PrimaryButton>

        <DrawerPresentational {...drawerPropsNoToggle}>
          <Box p={2}>Chevron hidden: onClick unset, so clicking does nothing</Box>
        </DrawerPresentational>
      </>;
  }
}`,...(y=(f=n.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{o as CustomWidth,e as Default,n as ImperativeApi,t as PresentationalAndHook,Ce as __namedExportsOrder,xe as default};
