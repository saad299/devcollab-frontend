export default function Benefits() {
  const benefits = [
    {
      title: "Find Collaborators Quickly",
      description: "Connect with developers who have the exact skills you need for your project. Skip the endless searching and start building.",
      icon: (
        <svg
          className="w-12 h-12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
    },
    {
      title: "Build Real-World Projects",
      description: "Work on actual projects that you can add to your portfolio. Gain experience and showcase your skills to employers.",
      icon: (
        <svg
          className="w-12 h-12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
    },
    {
      title: "Learn New Technologies",
      description: "Collaborate with developers using different tech stacks. Expand your knowledge by working on diverse projects.",
      icon: (
        <svg
          className="w-12 h-12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
        </svg>
      ),
    },
    {
      title: "Connect Globally",
      description: "Join a community of developers from around the world. Network, share ideas, and build lasting professional relationships.",
      icon: (
        <svg
          className="w-12 h-12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
        </svg>
      ),
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 py-12 md:py-16">
      <h2 className="font-display text-xl sm:text-2xl font-semibold text-gray-900 text-center mb-4">
        Why Use DevCollab?
      </h2>
      <p className="font-body text-gray-500 text-center mb-12 max-w-2xl mx-auto">
        Join thousands of developers who are building amazing projects together
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors"
          >
            <div className="text-blue-500 mb-4">{benefit.icon}</div>
            <h3 className="font-display text-lg font-semibold text-gray-900 mb-2">
              {benefit.title}
            </h3>
            <p className="font-body text-sm text-gray-500 leading-relaxed">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
