import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { 
  Trophy, BookOpen, Briefcase, Target, Brain, Star, CheckCircle 
} from "lucide-react";
import { careerMatches, combinationCodes } from "../data/careerData";
import { riasecDescriptions } from "../data/riasecQuestions";

interface RIASECScore {
  R: number;
  I: number;
  A: number;
  S: number;
  E: number;
  C: number;
}

interface ResultsReportProps {
  riasecScores: RIASECScore;
}

// Local simple badge component
const Badge = ({ children, variant = 'default' }: { children: React.ReactNode, variant?: 'default' | 'secondary' | 'outline' }) => {
  let baseClasses = "inline-block rounded-full px-3 py-0.5 text-xs font-semibold";
  let colorClasses = "";

  switch(variant) {
    case "default":
      colorClasses = "bg-blue-600 text-white";
      break;
    case "secondary":
      colorClasses = "bg-blue-100 text-blue-700";
      break;
    case "outline":
      colorClasses = "border border-gray-300 text-gray-700";
      break;
  }

  return <span className={`${baseClasses} ${colorClasses}`}>{children}</span>;
}

// Local simple progress bar component
const ProgressBar = ({ value }: { value: number }) => (
  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
    <div
      className="bg-blue-600 h-full transition-width duration-500"
      style={{ width: `${value}%` }}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    ></div>
  </div>
);

export default function ResultsReport({ riasecScores }: ResultsReportProps) {

  // Get top 3 RIASEC domains
  const sortedDomains = Object.entries(riasecScores)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 3) as [keyof RIASECScore, number][];

  // Generate Holland code (top 3 letters)
  const hollandCode = sortedDomains.map(([letter]) => letter).join('');
  
  // Get primary career match
  const primaryCode = sortedDomains[0][0];
  const secondaryCode = sortedDomains[1][0];
  const combinationCode = primaryCode + secondaryCode;
  
  const primaryMatch = careerMatches[primaryCode];
  const combinationMatch = combinationCodes[combinationCode];
  const careerProfile = combinationMatch || primaryMatch;

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-white to-indigo-50 p-6">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mb-4 shadow-lg">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold mb-1 text-indigo-900 tracking-wide">Your Career Assessment Results</h1>
          <p className="text-lg text-indigo-700">Holland Code: <span className="font-bold text-blue-700">{hollandCode}</span></p>
        </div>

        {/* Top 3 Interest Domains */}
        <Card className="shadow-lg rounded-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center text-indigo-800 font-semibold text-xl">
              <Target className="w-6 h-6 mr-2 text-blue-600" />
              Top 3 Career Interest Domains
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {sortedDomains.map(([domain, score], index) => (
                <div key={domain} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Badge variant={index === 0 ? "default" : "secondary"}>
                        #{index + 1}
                      </Badge>
                      <div>
                        <h3 className="text-lg font-semibold text-indigo-900">{riasecDescriptions[domain].name}</h3>
                        <p className="text-sm text-indigo-600">{riasecDescriptions[domain].description}</p>
                      </div>
                    </div>
                    <span className="text-lg font-bold text-indigo-900">{score}%</span>
                  </div>
                  <ProgressBar value={score} />
                  <div className="flex flex-wrap gap-2 mt-1">
                    {riasecDescriptions[domain].traits.map(trait => (
                      <Badge key={trait} variant="outline">{trait}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* All 6 RIASEC Domains */}
        <Card className="shadow-lg rounded-lg border border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center text-indigo-800 font-semibold text-xl">
              <Target className="w-6 h-6 mr-2 text-blue-600" />
              Complete RIASEC Profile (All 6 Domains)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(riasecScores)
                .sort(([,a], [,b]) => b - a)
                .map(([domain, score]) => (
                  <div key={domain} className="space-y-2 p-3 rounded border border-gray-200 bg-indigo-50 shadow-sm">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-indigo-900">
                        {riasecDescriptions[domain as keyof typeof riasecDescriptions].name}
                      </h3>
                      <span className="font-bold text-lg text-indigo-900">{score}%</span>
                    </div>
                    <ProgressBar value={score} />
                  </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Academic Subjects */}
          <Card className="shadow-lg rounded-lg border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-indigo-800 font-semibold text-xl">
                <BookOpen className="w-6 h-6 mr-2 text-blue-600" />
                Recommended Academic Subjects
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4">
                {careerProfile.academicSubjects.slice(0, 8).map(subject => (
                  <div key={subject} className="flex items-center p-3 bg-white rounded-lg shadow-sm border border-gray-200">
                    <Star className="w-5 h-5 mr-3 text-blue-700" />
                    <span className="font-medium text-indigo-900">{subject}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Career Recommendations */}
          <Card className="shadow-lg rounded-lg border border-gray-200">
            <CardHeader>
              <CardTitle className="flex items-center text-indigo-800 font-semibold text-xl">
                <Briefcase className="w-6 h-6 mr-2 text-blue-600" />
                Career Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-indigo-900 mb-2">{careerProfile.title}</h3>
                  <p className="text-indigo-700 text-sm mb-4">{careerProfile.description}</p>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {careerProfile.careers.slice(0, 6).map(career => (
                    <div key={career} className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg shadow-sm">
                      <span className="font-medium text-indigo-900">{career}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 className="font-medium text-indigo-900 mb-2">Ideal Work Environments:</h4>
                  <div className="flex flex-wrap gap-3">
                    {careerProfile.workEnvironments.map(env => (
                      <Badge key={env} variant="secondary">{env}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
