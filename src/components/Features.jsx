const Features = () => {
    return (
        <section className="section-padding flex justify-center items-center w-full bg-[#0a0a0a] text-white">
            <div className="container">
                <h2 className="text-4xl md:text-6xl font-bold mb-12 text-center">Engineered for Perfection</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Active Noise Cancellation", desc: "block out the world, tune into yours." },
                        { title: "40h Battery Life", desc: "More listening, less charging." },
                        { title: "Spatial Audio", desc: "Immersive 3D soundstage." }
                    ].map((feature, idx) => (
                        <div key={idx} className="p-8 border border-white/10 rounded-2xl hover:bg-white/5 transition-colors">
                            <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
                            <p className="text-white/60">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
