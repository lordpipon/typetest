import "@fontsource/jetbrains-mono/latin-400.css"
import "@fontsource/jetbrains-mono/latin-700.css"
import "./style.css"
const title="typetest"
const description="Test your typing speed and accuracy in nine languages, or measure your clicks per second. No account needed."
const image="https://typetest.lordpipon.com/preview.png"
export const metadata={
 title,description,
 openGraph:{title,description,type:"website",url:"https://typetest.lordpipon.com/",images:[{url:image,width:1280,height:640,alt:"typetest with a 30-second English typing test ready to start"}]},
 twitter:{card:"summary_large_image",title,description,images:[image]}
}
export default function Layout({children}){return <html lang="en"><body>{children}</body></html>}

