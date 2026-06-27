import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 py-12 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">About Lost & Found @AIET</h1>
            <p className="text-muted-foreground text-lg">
              Making campus life easier, one found item at a time
            </p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Lost & Found @AIET is a student-driven initiative designed to help the AIET community
                  reunite with their lost belongings. We understand how frustrating it can be to lose
                  important items on campus, and we're here to make the recovery process as smooth as possible.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold">How It Works</h2>
                <div className="space-y-3 text-muted-foreground">
                  <p>
                    <strong className="text-foreground">If you've lost something:</strong> Report it on our platform
                    with as much detail as possible. Include descriptions, colors, and where you last saw it.
                  </p>
                  <p>
                    <strong className="text-foreground">If you've found something:</strong> Submit details about the
                    item you found. Your good deed could make someone's day!
                  </p>
                  <p>
                    <strong className="text-foreground">Connecting:</strong> Once there's a match, owners and finders
                    can connect directly to arrange pickup.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold">About AIET</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Alva's Institute of Engineering and Technology (AIET) is a premier engineering institution
                  located in Moodbidri, Karnataka. Established under the Alva's Education Foundation, AIET
                  is committed to providing quality technical education and fostering innovation among students.
                </p>
                <div className="pt-4 border-t">
                  <p className="font-medium mb-2">Contact Information</p>
                  <div className="text-muted-foreground space-y-1">
                    <p>Alva's Institute of Engineering and Technology</p>
                    <p>Shobhavana Campus, Mijar, Moodbidri</p>
                    <p>Karnataka - 574225</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h2 className="text-2xl font-semibold">Development Team</h2>
                <p className="text-muted-foreground leading-relaxed">
                  This project was developed by students from the Department of Computer Science and Engineering
                  at AIET as part of their initiative to create practical solutions for campus life. The platform
                  is continuously maintained and improved to serve the AIET community better.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
