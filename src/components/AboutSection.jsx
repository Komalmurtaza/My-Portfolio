import { Briefcase, Code, User } from "lucide-react"

export const AboutSection = () => {
    return(
        <section id="about" className="py-24 px-4 relative">
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">About 
                    <span className="text-primary"> Me</span>
                </h2>
            

            <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 ">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold">Passionate Web Developer | Python Programming </h3>
                    <p className="text-muted-foreground">I’m a passionate Web Developer who loves turning ideas into functional and user-friendly applications. With experience in frontend development and a strong foundation in Python programming, I enjoy working across different layers of technology to bring complete projects to life.</p>
                    <p className="text-muted-foreground">From designing sleek interfaces with React and Tailwind to building efficient solutions with Python, I’m always exploring better ways to write clean and effective code. For me, coding isn’t just a skill it’s something I genuinely enjoy. Each project I take on sharpens my problem-solving abilities and fuels my motivation for the next challenge.</p>


                    <div className="flex flex-col md:flex-row gap-4 justify-center pt-4 ">
                        <a className="cosmic-button" href="#contact">
                            Get In Touch
                            </a>

                      <a className="py-2 px-6 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 hover:font-semibold" href="https://sg.docworkspace.com/d/sIAO49vrPAfn8lsUG?sa=601.1074" target="_blank" >
                            Download Resume
                            </a>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    <div className="gradient-border card-hover p-6">
                       <div className="flex gap-4 items-start">
                         <div className="rounded-full p-3  bg-primary/10">
                         <Code className="text-primary h-6 w-6"/>
                         </div>

                          <div className="text-left">
                            <h4 className="font-semibold  text-lg">Web Development</h4>
                            <p className="text-muted-foreground">I’m passionate about web development and enjoy turning ideas into interactive, user-friendly applications. I love exploring new technologies, improving my skills, and building projects that not only look good but also perform well.
                            </p>
                         </div>

                       </div>
                    </div>

                     <div className="gradient-border card-hover p-6">
                       <div className="flex gap-4 items-start">
                         <div className="rounded-full p-3  bg-primary/10">
                         <User className="text-primary h-6 w-6"/>
                         </div>

                         <div className="text-left">
                            <h4 className="font-semibold  text-lg">Tech Skills</h4>
                            <p className="text-muted-foreground">Frontend: HTML, CSS, JavaScript, React, Tailwind CSS
                            Backend: Node.js, Express.js (basic), Python (Tkinter, Flask basics)
                           Database: SQLite, Firebase (learning stage)
                           Other Tools: Git & GitHub, VS Code, NPM, Postman
                            </p>
                         </div>

                       </div>
                    </div>

                     <div className="gradient-border card-hover p-6">
                       <div className="flex gap-4 items-start">
                         <div className="rounded-full p-3  bg-primary/10">
                         <Briefcase className="text-primary h-6 w-6"/>
                         </div>

                          <div className="text-left">
                            <h4 className="font-semibold  text-lg">Goals</h4>
                            <p className="text-muted-foreground">I’m focused on improving my web development and Python programming, with a long-term goal of mastering the MERN stack to create powerful full-stack projects.
                            </p>
                         </div>

                       </div>
                    </div>
                    
                </div>
            </div>
</div>

        </section>

    )
}