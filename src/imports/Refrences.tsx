import svgPaths from "./svg-7hdbyuus3b";

// Use BASE_URL so paths work both locally and when deployed under a subpath
const ASSET_BASE = `${import.meta.env.BASE_URL}assets/`;
const DTU_LOGO = `${ASSET_BASE}DTU%20Logo.png`;

const imgDtuCollegeLogo = DTU_LOGO;
const imgHomePageImage = `${ASSET_BASE}DTU%20Campus%202.png`;
const imgStudentsStudiengInOpen = `${ASSET_BASE}Campus%20Grounds.png`;
const imgCampusImage1 = `${ASSET_BASE}DTU%20Campus%20-%20Learning%20Environment.png`;
const imgCampusImage2 = `${ASSET_BASE}DTU%20Campus%202.png`;
const imgCampusImage3 = `${ASSET_BASE}Campus%20Grounds.png`;
const imgStudentsStudiengInClass = `${ASSET_BASE}Modern%20Classrooms.png`;
const imgLibraryImage = `${ASSET_BASE}DTU%20Library%20-%20Research%20Hub.png`;
const imgCampusImage5 = `${ASSET_BASE}Modern%20Classrooms.png`;
const imgCampusImage4 = `${ASSET_BASE}DTU%20Campus%203.png`;
export default function Refrences() {
  return (
    <div className="bg-white relative size-full" data-name="refrences">
      <div className="absolute h-[57px] left-[265px] top-[104px] w-[58px]" data-name="DTU COLLEGE LOGO">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgDtuCollegeLogo} />
      </div>
      <div className="absolute h-[46px] left-[334px] top-[109.5px] w-[49px]" data-name="DTU EDGE LOGO">
        <div className="absolute inset-[-2%_0_-2%_-1.88%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 48">
            <path d={svgPaths.p306e5b80} id="DTU EDGE LOGO" stroke="var(--stroke-0, black)" strokeWidth="1.83826" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[378px] left-[265px] top-[187.5px] w-[454px]" data-name="HOME PAGE IMAGE">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[171%] left-[-82.4%] max-w-none top-[-25.92%] w-[284.31%]" src={imgHomePageImage} />
        </div>
      </div>
      <div className="absolute h-[340px] left-[284px] top-[606.5px] w-[416px]" data-name="STUDENTS STUDIENG IN OPEN">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgStudentsStudiengInOpen} />
      </div>
      <div className="absolute h-[340px] left-[284px] top-[987.5px] w-[416px]" data-name="CAMPUS IMAGE1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgCampusImage1} />
        </div>
      </div>
      <div className="absolute h-[340px] left-[284px] top-[1354.5px] w-[416px]" data-name="CAMPUS IMAGE2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCampusImage2} />
      </div>
      <div className="absolute h-[340px] left-[284px] top-[1735.5px] w-[416px]" data-name="CAMPUS IMAGE3">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgCampusImage3} />
        </div>
      </div>
      <div className="absolute h-[340px] left-[846px] top-[606.5px] w-[416px]" data-name="STUDENTS STUDIENG IN CLASS">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgStudentsStudiengInClass} />
        </div>
      </div>
      <div className="absolute h-[340px] left-[846px] top-[1749.5px] w-[416px]" data-name="LIBRARY IMAGE">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgLibraryImage} />
        </div>
      </div>
      <div className="absolute h-[340px] left-[846px] top-[987.5px] w-[416px]" data-name="CAMPUS IMAGE5">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgCampusImage5} />
        </div>
      </div>
      <div className="absolute h-[340px] left-[846px] top-[1368.5px] w-[416px]" data-name="CAMPUS IMAGE4">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgCampusImage4} />
        </div>
      </div>
    </div>
  );
}