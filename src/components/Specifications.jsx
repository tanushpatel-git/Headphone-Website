const Specifications = () => {
    return (
        <section className="section-padding bg-black text-white flex w-full justify-center items-center">
            <div className="container flex items-center w-full justify-center bg-[#050505] text-white">
                <div className="flex flex-col md:flex-row items-start justify-between w-full mt-10">
                    <div className="md:w-1/2 mb-10 md:mb-0">
                        <h2 className="text-4xl md:text-6xl font-bold mb-6">Technical<br />Specifications</h2>
                    </div>
                    <div className="md:w-1/2 space-y-6">
                        {[
                            { label: "Driver Size", value: "40mm" },
                            { label: "Frequency Response", value: "20Hz - 20kHz" },
                            { label: "Impedance", value: "32 Ohms" },
                            { label: "Connectivity", value: "Bluetooth 5.2" },
                            { label: "Weight", value: "250g" },
                        ].map((spec, idx) => (
                            <div key={idx} className="flex justify-between border-b border-white/20 pb-4">
                                <span className="text-white/60">{spec.label}</span>
                                <span className="font-medium">{spec.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Specifications;
