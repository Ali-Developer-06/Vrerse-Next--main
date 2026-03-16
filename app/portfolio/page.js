"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ExternalLink,
  Github,
  ArrowUpRight,
  Filter,
  Calendar,
  Users,
  Target,
  Zap,
  BarChart3,
  Code,
  Palette,
  Smartphone,
  Globe,
  ShoppingCart,
  Shield,
  Cloud,
  Sparkles,
  Star,
  TrendingUp,
  Eye,
  Download,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  X
} from "lucide-react";
import Image from "next/image";
import CustomCursor from "@/Components/CustomCursor";

// ========== PORTFOLIO PAGE ==========
export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 6;

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Development" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "ecommerce", label: "E-commerce" },
    { id: "design", label: "UI/UX Design" },
    { id: "marketing", label: "Digital Marketing" },
  ];

  const projects = [
    {
      id: 1,
      title: "Construction Adjudicator ",
      category: "Construction Dispute Resolution",
      description: "Professional adjudication services for construction disputes. Fast, fair, and legally sound resolutions to keep your projects on track.",
      technologies: ["Next.js", "Laravel", "MySQL", "Open Graph"],
      features: ["Legal Consultation", "Adjudication Services", "Blog", "4-Step Resolution Process", "Legal Consultation", "Free Initial Consultation"],
      year: "2025",
      duration: "1 Months",
      team: "2 Members",
      liveUrl: "https://construction-mu-nine.vercel.app/",
      githubUrl: "https://github.com/Ali-Developer-06/construction",
      color: "#3B82F6",
      image: "cons.png",
      challenges: [
          "Building a structured adjudicator nomination workflow",
          "Ensuring legal compliance and FCA-standard content accuracy",
          "Creating a clear case submission and tracking process"
        ],
        solutions: [
          "Designed a step-by-step nomination form with automated routing",
          "Collaborated with legal experts to validate all content and processes",
          "Built a transparent 4-step resolution flow with status tracking"
        ]
    },
    {
      id: 2,
      title: "XPACT – Financial Clarity",
      category: "Financial Services",
      description: "XPACT delivers professional financial management with cutting-edge technology. Experience clarity, compliance, and confidence in every business decision.",
      technologies: ["React js", "Tailwind CSS", "Framer Motion", "Lucide"],
      features: ["Growth Analytics", "Secure & Compliant", "24/7 Support", "Client Porta", "Bookkeeping & Managed Finance"],
      year: "2025",
      duration: "1 Months",
      team: "2 Members",
      liveUrl: "https://expact.netlify.app/",
      githubUrl: "https://github.com/Ali-Developer-06/xpact",
      color: "#F59E0B",
      image: "xpect.png",
      challenges: [
          "Presenting complex financial services in a simple, trustworthy UI",
          "Building client confidence through design and compliance messaging",
          "Ensuring fast performance with rich animations and motion effects"
        ],
        solutions: [
          "Used clean layout with clear service breakdowns and trust signals",
          "Highlighted FCA regulation, certifications, and client testimonials",
          "Optimized Framer Motion animations for smooth, lightweight rendering"
        ]
    },
    {
      id: 3,
      title: "Relospot",
      category: "Real Estate",
      description: "Relospot is a dual-purpose platform for property rentals (houses, apartments) & job listings, helping users find both accommodation & employment opportunities in one place.",
      technologies: ["React js", "Tailwind CSS", "Shopify", "PostgreSQL"],
      features: ["Property Listing", "Job Portal", "Real Estate", "Careers"],
      year: "2024",
      duration: "1 Months",
      team: "2 Members",
      liveUrl: "https://relospot.netlify.app/",
      githubUrl: "https://github.com/Ali-Developer-06/relospot",
      color: "#0F172A",
      image: "relospot.png",
      challenges: ["HIPAA compliance", "Real-time video", "Cross-platform"],
      solutions: ["End-to-end encryption", "Optimized streaming", "Unified codebase"]
    },
    {
      id: 4,
      title: "ChefHome",
      category: "Food & Restaurant",
      description: "A modern food platform connecting home chefs and food lovers. Browse home-cooked meals, place orders, and enjoy authentic homemade food delivered to your door.",
      technologies: ["Next.js", "Tailwind CSS", "React", "Bun"],
      features: ["Chef Profiles", "Menu Listings", "Order Tracking", "Ratings & Reviews", "Home Delivery"],
      year: "2025",
      duration: "1 Month",
      team: "2 Members",
      liveUrl: "https://chefhome-r68u.vercel.app/",
      githubUrl: "https://github.com/Ali-Developer-06/chefhome",
      color: "#F59E0B",
      image: "chef.png",
      challenges: [
        "Connecting home chefs with local customers seamlessly",
        "Building a reliable order and delivery tracking system",
        "Ensuring food quality trust between chefs and buyers"
      ],
      solutions: [
        "Designed an intuitive chef profile and menu listing system",
        "Implemented real-time order status updates for customers",
        "Added rating and review system to build community trust"
      ]
    },
    {
      id: 5,
      title: "GoalPulse",
      category: "Sports & Entertainment",
      description: "A real-time football score tracking platform with live match updates, team stats, and registration system for football fans.",
      technologies: ["HTML", "CSS", "JavaScript"],
      features: ["Live Match Scores", "Match Details", "Team Stats", "User Registration", "Responsive Design"],
      year: "2024",
      duration: "2 Months",
      team: "1 Member",
      liveUrl: "https://ali-developer-06.github.io/goalPulse/",
      githubUrl: "https://github.com/Ali-Developer-06/goalPulse",
      color: "#3B82F6",
      image: "goal.png",
      challenges: [
        "Displaying real-time match data in a clean, readable format",
        "Building a smooth user registration and login flow",
        "Making the interface responsive across all screen sizes"
      ],
      solutions: [
        "Designed dynamic match cards with live score updates using JavaScript",
        "Created a dedicated registration page with form validation",
        "Used flexible CSS layouts to ensure full mobile responsiveness"
      ]
    },
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  // Pagination
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const indexOfLastProject = currentPage * projectsPerPage;
  const indexOfFirstProject = indexOfLastProject - projectsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstProject, indexOfLastProject);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-white">
      {/* ========== Cursor Effect ========== */}
        <CustomCursor />

      {/* ========== HERO SECTION ========== */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-50" />
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-64 h-64 border-2 border-[#3B82F6] rounded-full" />
          <div className="absolute bottom-20 right-10 w-80 h-80 border-2 border-[#F59E0B] rounded-full" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border-2 border-[#0F172A] rotate-45" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F59E0B]/10 text-[#0F172A] text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Showcase of Excellence</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#0F172A] mb-6">
              Our <span className="text-[#3B82F6]">Portfolio</span>
            </h1>
            
            <p className="text-xl text-[#64748B] mb-10 max-w-3xl mx-auto">
              Explore our successful projects that demonstrate our expertise in 
              delivering innovative digital solutions across various industries.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto mt-12">
              {[
                { value: projects.length, label: "Projects", icon: Target, color: "#3B82F6" },
                { value: "98%", label: "Success Rate", icon: Star, color: "#F59E0B" },
                { value: "10+", label: "Happy Clients", icon: Users, color: "#0F172A" },
                { value: "1M+", label: "Users Impacted", icon: TrendingUp, color: "#3B82F6" },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * idx }}
                    className="text-center"
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ backgroundColor: `${stat.color}10` }}>
                      <Icon size={24} style={{ color: stat.color }} />
                    </div>
                    <div className="text-3xl font-bold text-[#0F172A]">{stat.value}</div>
                    <div className="text-sm text-[#64748B]">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== FILTER SECTION ========== */}
      <section className="py-12 bg-gray-50 top-20 z-30 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Filter className="text-[#64748B]" />
              <span className="text-[#0F172A] font-medium">Filter by:</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => {
                    setActiveFilter(filter.id);
                    setCurrentPage(1);
                  }}
                  className={`px-5 py-2.5 rounded-lg text-[14px] transition-all ${
                    activeFilter === filter.id
                      ? "bg-[#0F172A] text-white shadow-lg"
                      : "bg-white text-[#334155] border border-gray-200 hover:border-[#0F172A]"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            
            <div className="text-sm text-[#64748B]">
              Showing {filteredProjects.length} projects
            </div>
          </div>
        </div>
      </section>

      {/* ========== PORTFOLIO GRID ========== */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {currentProjects.length > 0 ? (
              <motion.div
                key={activeFilter + currentPage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {currentProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedProject(project)}
                    className="group cursor-pointer"
                  >
                    <div className="h-full bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-[#3B82F6] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                      {/* Project Image */}
                      <div className="relative h-48 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                        <div 
                          className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                          style={{ backgroundImage: `url(${project.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        
                        {/* Category Badge */}
                        <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-sm font-medium text-white backdrop-blur-sm bg-black/30">
                          {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                        </div>
                        
                        {/* View Project */}
                        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Eye className="text-white" size={20} />
                        </div>
                      </div>

                      {/* Project Content */}
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-[#0F172A] mb-2 group-hover:text-[#3B82F6] transition-colors">
                              {project.title}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-[#64748B]">
                              <Calendar size={14} />
                              <span>{project.year}</span>
                              <span>•</span>
                              <span>{project.duration}</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-[#64748B] mb-6 line-clamp-2">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.technologies.slice(0, 3).map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-[#64748B]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-[#64748B]">
                              +{project.technologies.length - 3} more
                            </span>
                          )}
                        </div>

                        {/* Features */}
                        <div className="pt-6 border-t border-gray-100">
                          <div className="flex items-center justify-between">
                            <div className="space-y-2">
                              {project.features.slice(0, 2).map((feature, idx) => (
                                <div key={idx} className="flex items-center text-sm">
                                  <div className="w-1.5 h-1.5 rounded-full mr-2" style={{ backgroundColor: project.color }} />
                                  <span className="text-[#64748B]">{feature}</span>
                                </div>
                              ))}
                            </div>
                            
                            <div className="flex items-center text-[#3B82F6] font-medium group-hover:gap-3 transition-all">
                              <span>Case Study</span>
                              <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <Target className="w-16 h-16 text-gray-300 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-[#0F172A] mb-3">No Projects Found</h3>
                <p className="text-[#64748B] max-w-md mx-auto">
                  No projects available in this category. Please select another filter.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ========== PAGINATION ========== */}
          {filteredProjects.length > projectsPerPage && (
            <div className="flex justify-center items-center gap-4 mt-16">
              <button
                onClick={() => paginate(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#0F172A] transition-colors"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex items-center gap-2">
                {[...Array(totalPages)].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => paginate(idx + 1)}
                    className={`w-10 h-10 rounded-lg font-medium ${
                      currentPage === idx + 1
                        ? "bg-[#0F172A] text-white"
                        : "text-[#334155] hover:bg-gray-100"
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>

              <button
                onClick={() => paginate(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:border-[#0F172A] transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ========== PROJECT DETAIL MODAL ========== */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-1.5 rounded-full text-sm font-medium" style={{ 
                        backgroundColor: `${selectedProject.color}15`,
                        color: selectedProject.color
                      }}>
                        {selectedProject.category.toUpperCase()}
                      </span>
                      <div className="text-sm text-[#64748B]">
                        {selectedProject.year} • {selectedProject.duration} • {selectedProject.team}
                      </div>
                    </div>
                    
                    <h3 className="text-4xl font-bold text-[#0F172A] mb-2">{selectedProject.title}</h3>
                    <div className="text-xl text-[#64748B] mb-4">{selectedProject.client}</div>
                    
                    <p className="text-lg text-[#64748B] max-w-3xl">
                      {selectedProject.description}
                    </p>
                  </div>
                  
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="w-10 h-10 rounded-xl border border-gray-200 flex items-center justify-center hover:border-[#0F172A] transition-colors flex-shrink-0"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="grid lg:grid-cols-3 gap-8 mb-12">
                  {/* Technologies */}
                  <div className="lg:col-span-2">
                    <h4 className="text-2xl font-bold text-[#0F172A] mb-6 pb-3 border-b border-gray-200">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-[#64748B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <h4 className="text-2xl font-bold text-[#0F172A] mb-6 pb-3 border-b border-gray-200">
                      Key Results
                    </h4>
                    <div className="space-y-4">
                      {selectedProject.features.map((result, idx) => (
                        <div key={idx} className="flex items-center">
                          <div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: selectedProject.color }} />
                          <span className="text-[#64748B]">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Challenges & Solutions */}
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                  <div>
                    <h4 className="text-2xl font-bold text-[#0F172A] mb-6 pb-3 border-b border-gray-200">
                      Challenges
                    </h4>
                    <div className="space-y-4">
                      {selectedProject.challenges.map((challenge, idx) => (
                        <div key={idx} className="flex items-start">
                          <div className="w-6 h-6 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-0.5" 
                                style={{ backgroundColor: `${selectedProject.color}10` }}>
                            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: selectedProject.color }} />
                          </div>
                          <span className="text-[#64748B]">{challenge}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold text-[#0F172A] mb-6 pb-3 border-b border-gray-200">
                      Our Solutions
                    </h4>
                    <div className="space-y-4">
                      {selectedProject.solutions.map((solution, idx) => (
                        <div key={idx} className="flex items-start">
                          <div className="w-6 h-6 rounded-full flex items-center justify-center mr-4 flex-shrink-0 mt-0.5" 
                                style={{ backgroundColor: `${selectedProject.color}10` }}>
                            <Zap size={12} style={{ color: selectedProject.color }} />
                          </div>
                          <span className="text-[#64748B]">{solution}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="pt-8 border-t border-gray-200">
                  <div className="flex flex-col sm:flex-row gap-4">

                      <a href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-8 py-4 bg-[#0F172A] text-white font-semibold rounded-xl hover:bg-[#334155] transition-colors flex items-center justify-center group"
                    >
                      <ExternalLink className="mr-3" size={20} />
                      View Live Project
                      <ArrowUpRight className="ml-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </a>

                      <a href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-8 py-4 bg-white text-[#0F172A] font-semibold rounded-xl border-2 border-gray-200 hover:border-[#0F172A] transition-colors flex items-center justify-center"
                    >
                      <Github className="mr-3" size={20} />
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}