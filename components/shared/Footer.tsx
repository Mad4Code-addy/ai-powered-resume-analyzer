import { NavLink } from "@/components/ui/nav-link"

export function Footer() {
  return (
    <footer className="border-t bg-muted/50 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-primary mb-4">
              SkillScan <span className="text-accent">AI</span>
            </h3>
            <p className="text-muted-foreground mb-4">
              Transform your resume with AI-powered analysis. Get instant feedback,
              scores, and actionable recommendations to land your dream job.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <NavLink href="/analyze" className="hover:text-foreground transition-colors">
                  Analyze Resume
                </NavLink>
              </li>
              <li>
                <NavLink href="/" className="hover:text-foreground transition-colors">
                  Features
                </NavLink>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <NavLink href="/" className="hover:text-foreground transition-colors">
                  About
                </NavLink>
              </li>
              <li>
                <NavLink href="/" className="hover:text-foreground transition-colors">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t mt-8 pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; {new Date().getFullYear()} SkillScan AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

