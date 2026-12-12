function LearningInsights({ subjects, resources, topics, flashcards }) {
  // Calculate overall roadmap progress directly from all topics
  const totalTopics = topics.length
  const totalUnderstoodTopics = topics.filter(
    (topic) => topic.status === 'understood'
  ).length
  const overallProgressPercent =
    totalTopics === 0
      ? 0
      : Math.round((totalUnderstoodTopics / totalTopics) * 100)

  // Calculate resource-type counts using filter()
  const totalResources = resources.length
  const videoCount = resources.filter((resource) => resource.type === 'video').length
  const websiteCount = resources.filter(
    (resource) => resource.type === 'website'
  ).length
  const noteCount = resources.filter((resource) => resource.type === 'note').length

  const summaryCards = [
    {
      label: 'Subjects',
      value: subjects.length,
      emoji: '📚',
      color: '#C4B5FD',
    },
    {
      label: 'Resources',
      value: totalResources,
      emoji: '🗂️',
      color: '#FDE68A',
    },
    {
      label: 'Concepts Understood',
      value: totalUnderstoodTopics,
      emoji: '✅',
      color: '#A7F3D0',
    },
    {
      label: 'Flashcards',
      value: flashcards.length,
      emoji: '🧠',
      color: '#FBC4AB',
    },
  ]

  const resourceDistribution = [
    {
      type: 'video',
      label: 'Video',
      emoji: '🎬',
      count: videoCount,
      color: '#FBC4AB',
    },
    {
      type: 'website',
      label: 'Website',
      emoji: '🌐',
      count: websiteCount,
      color: '#BFDBFE',
    },
    {
      type: 'note',
      label: 'Personal Note',
      emoji: '📝',
      count: noteCount,
      color: '#FDE68A',
    },
  ]

  return (
    <section className="module-page" aria-labelledby="insights-welcome-heading">
      <header className="welcome-banner welcome-banner--sky">
        <div>
          <span className="welcome-badge">Learning Insights</span>
          <h2 id="insights-welcome-heading" className="welcome-heading">
            Look how far you've come.
          </h2>
          <p className="welcome-subheading">
            Every concept understood and every resource collected tells a story of your growth.
          </p>
        </div>

        <div className="banner-bento-tiles" aria-hidden="true">
          <div className="bento-tile bento-tile--lavender">📚</div>
          <div className="bento-tile bento-tile--mint">✅</div>
          <div className="bento-tile bento-tile--butter">📊</div>
          <div className="bento-tile bento-tile--peach">🧠</div>
        </div>
      </header>

      {/* Four Summary Statistic Cards */}
      <div className="insights-stats-grid">
        {summaryCards.map((card) => (
          <article
            key={card.label}
            className="insights-stat-card"
            style={{ backgroundColor: card.color }}
          >
            <div className="insights-stat-top">
              <span className="insights-stat-label">{card.label}</span>
              <span className="insights-stat-emoji" aria-hidden="true">
                {card.emoji}
              </span>
            </div>
            <p className="insights-stat-value">{card.value}</p>
          </article>
        ))}
      </div>

      {/* Overall Learning Progress & Resource-Type Distribution */}
      <div className="insights-bento-row">
        <section
          className="insights-panel"
          aria-labelledby="overall-progress-heading"
        >
          <div className="insights-panel-header">
            <h3 id="overall-progress-heading" className="insights-panel-title">
              Overall Learning Progress
            </h3>
            <span className="insights-count-pill">
              {totalUnderstoodTopics} / {totalTopics} understood
            </span>
          </div>

          <div className="overall-progress-body">
            <div
              className="circular-progress"
              style={{
                background: `conic-gradient(#A7F3D0 0% ${overallProgressPercent}%, #E6E2DA ${overallProgressPercent}% 100%)`,
              }}
              role="img"
              aria-label={`Overall learning progress: ${overallProgressPercent}%`}
            >
              <div className="circular-progress-inner">
                <span className="circular-progress-value">
                  {overallProgressPercent}%
                </span>
              </div>
            </div>

            <div className="overall-progress-details">
              <p className="overall-progress-summary">
                You have marked{' '}
                <strong>
                  {totalUnderstoodTopics} of {totalTopics}
                </strong>{' '}
                roadmap {totalTopics === 1 ? 'topic' : 'topics'} as understood.
              </p>
              <p className="insights-helper-note">
                Progress reflects your self-reported understanding of roadmap topics.
              </p>

              {subjects.length > 0 && totalTopics === 0 && (
                <p className="insights-inline-nudge">
                  Add milestones in <strong>Learning Roadmap</strong> to start tracking topic progress here.
                </p>
              )}
            </div>
          </div>
        </section>

        <section
          className="insights-panel"
          aria-labelledby="knowledge-collection-heading"
        >
          <div className="insights-panel-header">
            <h3
              id="knowledge-collection-heading"
              className="insights-panel-title"
            >
              Your Knowledge Collection
            </h3>
            <span className="insights-count-pill insights-count-pill--butter">
              {totalResources} total
            </span>
          </div>

          <div className="resource-dist-list">
            {resourceDistribution.map((item) => {
              const typePercentage =
                totalResources === 0
                  ? 0
                  : Math.round((item.count / totalResources) * 100)

              return (
                <div key={item.type} className="resource-dist-row">
                  <div className="resource-dist-meta">
                    <span className="resource-dist-name">
                      <span aria-hidden="true">{item.emoji}</span> {item.label}
                    </span>
                    <span className="resource-dist-count">
                      {item.count} ({typePercentage}%)
                    </span>
                  </div>

                  <div className="progress-track progress-track--lg">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${typePercentage}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {subjects.length === 0 ? (
        <div className="empty-shelf-card">
          <div className="empty-shelf-icon empty-shelf-icon--sky" aria-hidden="true">
            📊
          </div>
          <h3 className="empty-shelf-title">Create your first learning shelf</h3>
          <p className="empty-shelf-description">
            Head over to My Learning Shelf to add your first subject. As you collect resources, build roadmaps, and write flashcards, your insights will appear here.
          </p>
        </div>
      ) : (
        <>
          {/* Subject-wise Learning Progress */}
          <section
            className="insights-panel"
            aria-labelledby="subject-progress-heading"
          >
            <div className="insights-panel-header">
              <h3
                id="subject-progress-heading"
                className="insights-panel-title"
              >
                Subject-wise Learning Progress
              </h3>
              <span className="insights-count-pill insights-count-pill--mint">
                {subjects.length} {subjects.length === 1 ? 'Subject' : 'Subjects'}
              </span>
            </div>

            {totalTopics === 0 && (
              <p className="insights-inline-nudge">
                No roadmap topics created yet. Explore <strong>Learning Roadmap</strong> to add milestones for your subjects.
              </p>
            )}

            <div className="subject-progress-list">
              {subjects.map((subject) => {
                const subjectTopics = topics.filter(
                  (topic) => topic.subjectId === subject.id
                )
                const subjectTotalTopics = subjectTopics.length
                const subjectUnderstoodTopics = subjectTopics.filter(
                  (topic) => topic.status === 'understood'
                ).length
                const subjectProgressPercent =
                  subjectTotalTopics === 0
                    ? 0
                    : Math.round(
                        (subjectUnderstoodTopics / subjectTotalTopics) * 100
                      )

                return (
                  <div key={subject.id} className="subject-progress-item">
                    <div className="subject-progress-item-top">
                      <span className="subject-progress-item-name">
                        {subject.name}
                      </span>
                      <span className="subject-progress-item-meta">
                        {subjectUnderstoodTopics} / {subjectTotalTopics} understood •{' '}
                        <strong>{subjectProgressPercent}%</strong>
                      </span>
                    </div>

                    <div className="progress-track progress-track--lg">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${subjectProgressPercent}%`,
                          backgroundColor: subject.color,
                        }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Individual Subject Summaries */}
          <section
            className="subjects-section"
            aria-labelledby="shelf-summaries-heading"
          >
            <div className="subjects-header">
              <div className="subjects-title-group">
                <h3 id="shelf-summaries-heading" className="subjects-heading">
                  A Closer Look at Your Shelves
                </h3>
              </div>
            </div>

            <div className="subjects-grid">
              {subjects.map((subject) => {
                const subjectResourceCount = resources.filter(
                  (resource) => resource.subjectId === subject.id
                ).length
                const subjectTopicCount = topics.filter(
                  (topic) => topic.subjectId === subject.id
                ).length
                const subjectFlashcardCount = flashcards.filter(
                  (card) => card.subjectId === subject.id
                ).length

                return (
                  <article
                    key={subject.id}
                    className="subject-summary-card"
                    style={{ backgroundColor: subject.color }}
                  >
                    <h4 className="subject-summary-title">{subject.name}</h4>

                    <div className="subject-summary-metrics">
                      <div className="subject-summary-metric">
                        <span className="summary-metric-label">Resources</span>
                        <span className="summary-metric-value">
                          {subjectResourceCount}
                        </span>
                      </div>
                      <div className="subject-summary-metric">
                        <span className="summary-metric-label">Topics</span>
                        <span className="summary-metric-value">
                          {subjectTopicCount}
                        </span>
                      </div>
                      <div className="subject-summary-metric">
                        <span className="summary-metric-label">Flashcards</span>
                        <span className="summary-metric-value">
                          {subjectFlashcardCount}
                        </span>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        </>
      )}
    </section>
  )
}

export default LearningInsights
