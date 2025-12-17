import React from 'react';
import { motion } from 'framer-motion';

const VideoSection = () => {
    const videos = [
        {
            id: 'XfSgMpbHXWo',
            title: 'Understanding Gallbladder Surgery',
            featured: true,
        },
        {
            id: '-FSV7jvp8dc',
            title: 'Laparoscopic Gallbladder Removal',
            featured: false,
        },
        {
            id: 'Yd856VyQy6s',
            title: 'Recovery After Gallbladder Surgery',
            featured: false,
        },
    ];

    const featuredVideo = videos.find(v => v.featured);
    const sideVideos = videos.filter(v => !v.featured);

    return (
        <section className="py-12 lg:py-16 bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10"
                >
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 mb-4">
                        Everything You Should Know About <span className="text-primary-500">Gallbladder</span>
                    </h2>
                    <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
                        Explained by Dr. Peters
                    </p>
                </motion.div>

                {/* Video Grid - 1 Large + 2 Small */}
                <div className="grid lg:grid-cols-[2fr_1fr] gap-5">
                    {/* Featured Large Video */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="rounded-2xl overflow-hidden shadow-xl bg-slate-900"
                    >
                        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src={`https://www.youtube.com/embed/${featuredVideo.id}?si=2REI_DzZhvk-UXZh`}
                                title={featuredVideo.title}
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            ></iframe>
                        </div>
                    </motion.div>

                    {/* Side Videos Stack */}
                    <div className="flex flex-col gap-5">
                        {sideVideos.map((video, idx) => (
                            <motion.div
                                key={video.id}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: idx * 0.1 }}
                                className="rounded-xl overflow-hidden shadow-lg bg-slate-900 flex-1"
                            >
                                <div className="relative w-full h-full" style={{ minHeight: '180px' }}>
                                    <iframe
                                        className="absolute inset-0 w-full h-full"
                                        src={`https://www.youtube.com/embed/${video.id}`}
                                        title={video.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VideoSection;
