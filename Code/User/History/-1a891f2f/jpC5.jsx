export default function Stepper({steps}) {
 

  return (
    <div className="w-full  ">
      <div className="flex items-start justify-between min-w-[800px]">
        {steps.map((step, index) => {
          const isActive = index === 0;

          return (
            <div key={step.id} className="flex items-center flex-1">
              {/* Step */}
              <div className="flex flex-col items-center">
                {/* Circle */}
                <div
                  className={`w-11 h-11 flex items-center justify-center rounded-full border text-sm font-semibold
                    ${
                      isActive
                        ? "border-green-500 text-green-500 bg-green-50"
                        : "border-gray-300 text-gray-400"
                    }
                  `}
                >
                  {step.id}
                </div>

                {/* Label */}
                <span
                  className={`mt-2 text-[11px] whitespace-nowrap
                    ${
                      isActive
                        ? "text-green-500 font-semibold"
                        : "text-gray-400"
                    }
                  `}
                >
                  {step.label}
                </span>
              </div>

              {/* Line */}
              {index !== steps.length - 1 && (
                <div className="flex-1 2xl:w-45 xl:w-33 lg:w-18 h-px mx-3 bg-gray-200 relative -top-3">
                  
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
