import { Form, Formik } from "formik";
import { SectionHeader } from "../components/familyprofileinfo/SectionHeader";
import arro from "../assets/image-header/arrow-right.svg";
import arroright from "../assets/image-family/Line arrow-right.svg";
import logo from "../assets/image-family/doctor-svgrepo-com 1.svg";
import { Grid3 } from "../components/familyprofileinfo/Grid3";
import { BaseInput } from "../components/familyprofileinfo/BaseInput";
import { SelectInput } from "../components/familyprofileinfo/SelectInput";
import { Grid1 } from "../components/familyprofileinfo/Grid1";
import { DateInput } from "../components/familyprofileinfo/DateInput";
import Btn from "../components/btn/Btn";
import { DoctorSection } from "../components/familyprofileinfo/DoctorSection";

export default function FamilyProfileDoctors() {
  return (
    <main>
      <Formik
      //    initialValues={{
      //     homeNumber: "",
      //     familyNumber: "",
      //     governorate: "",
      //     administration: "",
      //     unit: "",
      //     headName: "",
      //     nationalId: "",
      //     address: "",
      //     phoneHome: "",
      //     phoneWork: "",
      //     phoneNear: "",
      //   }}
      //   validationSchema={validationSchema}
      //   onSubmit={(values) => {
      //     console.log(values);
      //   }}
      >
        <Form className="bg-[#e2e8f049] flex flex-col mb-5 rounded-b-lg rounded-t-lg">
          <div className="bg-[#FFFFFF] flex flex-col gap-6 p-6 rounded-t-lg ">
            <SectionHeader title={"الأطباء المتابعين"} logoSrc={logo} />
            <div className=" border border-gray-100  "></div>

            <div className="flex w-full  gap-4 mb-4 p-4 rounded-lg">
             <div className="w-1/2">
                 <DoctorSection
                number="1"
                title="طبيب الأسرة"
                selectName="familyDoctor"
                dateName="familyStartDate"
                
                bgColor="bg-green-50"
                borderColor="border-green-200"
                 textColor="text-green-700"
              />
             </div>

            <div className="w-1/2">
                  <DoctorSection
                number="2"
                title="طبيب الأسنان"
                selectName="dentistDoctor"
                dateName="dentistStartDate"
                
                bgColor="bg-[#F2F8FF]"
                borderColor="border-[#95BCDD]"
                textColor="text-[#1E88E5]"
              />
            </div>
            </div>
          </div>
          <div className=" flex p-6 w-full justify-between">
            <div>
              <Btn
                className="btn-ghoast w-34 flex gap-2 border border-gray-200  font-semibold "
                iconPosition="left"
                text={"السابق"}
                icon={arroright}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Btn
                type="submit"
                className="btn-ghoast flex gap-2 justify-start  font-semibold "
                text={"حفظ مؤقت"}
              />
              <Btn
                type="submit"
                className="btn-green flex gap-2 justify-start  font-semibold "
                text={"التالي"}
                icon={arro}
              />
            </div>
          </div>
        </Form>
      </Formik>
    </main>
  );
}
