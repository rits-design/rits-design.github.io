import footerHtml from './footer.html?raw'

/** Site footer — matched to shanghai.nyu.edu */
export default function Footer() {
  return <div dangerouslySetInnerHTML={{ __html: footerHtml }} />
}
