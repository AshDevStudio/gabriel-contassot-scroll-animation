import img1 from "../assets/img-1.png";
import img2 from "../assets/img-2.png";
import img3 from "../assets/img-3.png";
import img4 from "../assets/img-4.png";
import img5 from "../assets/img-5.png";
import img6 from "../assets/img-6.png";

export default function SectionPreviews() {
    return (
        <div className="section-previews">
            <div className="img" id="preview-1"><img src={img1} /></div>
            <div className="img" id="preview-2"><img src={img2} /></div>
            <div className="img" id="preview-3"><img src={img3} /></div>
            <div className="img" id="preview-4"><img src={img4} /></div>
            <div className="img" id="preview-5"><img src={img5} /></div>
            <div className="img" id="preview-6"><img src={img6} /></div>
        </div>
    );
}
