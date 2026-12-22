import hisingenLicense from "../../../../licenses/Hisingen-MIT.txt?raw";
import license from "../../../../LICENSE?raw";

export function OpenSourceLicense() {
  return <details className="disclosure">
    <summary>软件许可 · MITNC-1.0</summary>
    <pre className="about-license" lang="en">{license}</pre>
    <p>Hisingen · MIT</p>
    <pre className="about-license" lang="en">{hisingenLicense}</pre>
  </details>;
}
