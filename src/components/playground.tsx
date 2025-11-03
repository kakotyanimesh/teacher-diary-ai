"use client";

import { forwardRef, useState } from "react";
import Input from "./ui/input";
import { Button } from "./ui/Button";

const Playground = forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>((props, ref) => {
    const [formData, setFormData] = useState({
        class: "",
        topic: "",
        learningPoints: "",
        pedagogy: "",
    });
    const [isLoading, setIsLoading] = useState(false);
    const [output, setOutput] = useState("");

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        setOutput("");

        // Simulate API call
        setTimeout(() => {
            setOutput(`Daily Diary Generated for:
            
Class: ${formData.class}
Topic: ${formData.topic}
Learning Points: ${formData.learningPoints}
Pedagogy Used: ${formData.pedagogy}

Generated content will appear here after AI processing...`);
            setIsLoading(false);
        }, 2000);
    };

    return (
        <div ref={ref} {...props} className='max-w-7xl mx-auto p-6'>
            <h1 className='text-3xl font-bold text-center mb-8'>
                Daily Diary Generator
            </h1>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                {/* Left Side - Form */}
                <div className='space-y-6'>
                    <h2 className='text-xl font-semibold mb-4'>
                        Input Details
                    </h2>

                    <form className='space-y-4'>
                        <div>
                            <label className='block text-sm font-medium mb-2'>
                                Class
                            </label>
                            <Input
                                placeholder='Enter class name...'
                                className='w-full'
                                value={formData.class}
                                onChange={(e) =>
                                    handleInputChange("class", e.target.value)
                                }
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-medium mb-2'>
                                Topic
                            </label>
                            <Input
                                placeholder='Enter topic...'
                                className='w-full'
                                value={formData.topic}
                                onChange={(e) =>
                                    handleInputChange("topic", e.target.value)
                                }
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-medium mb-2'>
                                Learning Points
                            </label>
                            <Input
                                placeholder='Enter learning points...'
                                className='w-full'
                                value={formData.learningPoints}
                                onChange={(e) =>
                                    handleInputChange(
                                        "learningPoints",
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-medium mb-2'>
                                Pedagogy Used
                            </label>
                            <Input
                                placeholder='Enter pedagogy used...'
                                className='w-full'
                                value={formData.pedagogy}
                                onChange={(e) =>
                                    handleInputChange(
                                        "pedagogy",
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <Button
                            className='w-full bg-blue-600 text-white hover:bg-blue-700 py-3 disabled:opacity-50'
                            onClick={handleGenerate}
                            // disabled={isLoading}
                        >
                            {isLoading
                                ? "Generating..."
                                : "Generate Daily Diary"}
                        </Button>
                    </form>
                </div>

                {/* Right Side - Output */}
                <div className='space-y-6'>
                    <h2 className='text-xl font-semibold mb-4'>
                        Generated Output
                    </h2>

                    <div className='min-h-[400px] border border-gray-300 rounded-lg p-4 bg-gray-50'>
                        {isLoading ? (
                            <div className='flex flex-col items-center justify-center h-full space-y-4'>
                                <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600'></div>
                                <p className='text-gray-600'>
                                    Generating your daily diary...
                                </p>
                                <div className='flex space-x-1'>
                                    <div className='w-2 h-2 bg-blue-600 rounded-full animate-bounce'></div>
                                    <div
                                        className='w-2 h-2 bg-blue-600 rounded-full animate-bounce'
                                        style={{
                                            animationDelay: "0.1s",
                                        }}></div>
                                    <div
                                        className='w-2 h-2 bg-blue-600 rounded-full animate-bounce'
                                        style={{
                                            animationDelay: "0.2s",
                                        }}></div>
                                </div>
                            </div>
                        ) : output ? (
                            <div className='whitespace-pre-wrap text-gray-800'>
                                {output}
                            </div>
                        ) : (
                            <div className='flex items-center justify-center h-full text-gray-500'>
                                <p>
                                    Your generated daily diary will appear
                                    here...
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
});

Playground.displayName = "Playground";

export default Playground;
