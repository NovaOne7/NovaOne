import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { Eye, EyeOff, Lock, User, Zap, Shield, Database, Activity, AlertCircle } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { motion } from "motion/react";

export function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const success = await login(username, password);
      if (!success) {
        setError('Invalid username or password');
      }
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/30 to-accent/20 p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #2596be 2px, transparent 2px),
                           radial-gradient(circle at 75% 75%, #4db3d3 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Left Side - Branding */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center space-y-8 lg:pr-8"
        >
          {/* Logo and Company Name */}
          <div className="text-center lg:text-left">
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center justify-center lg:justify-start gap-4 mb-6"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-sidebar-accent rounded-2xl flex items-center justify-center shadow-lg nova-glow">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-sidebar-accent bg-clip-text text-transparent">
                  Ensor
                </h1>
                <p className="text-lg text-muted-foreground">NovaOne Platform</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="text-3xl font-bold mb-4">Smart Analytics Platform</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Advanced energy monitoring and management solution for modern businesses
              </p>
            </motion.div>

            {/* Feature Highlights */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="flex items-center gap-3 p-4 bg-card/50 rounded-lg border">
                <Database className="w-6 h-6 text-primary" />
                <div>
                  <h4 className="font-medium">Real-time Data</h4>
                  <p className="text-sm text-muted-foreground">Live monitoring</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card/50 rounded-lg border">
                <Activity className="w-6 h-6 text-primary" />
                <div>
                  <h4 className="font-medium">AI Analytics</h4>
                  <p className="text-sm text-muted-foreground">Predictive insights</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card/50 rounded-lg border">
                <Shield className="w-6 h-6 text-primary" />
                <div>
                  <h4 className="font-medium">Secure Access</h4>
                  <p className="text-sm text-muted-foreground">Enterprise security</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card/50 rounded-lg border">
                <Zap className="w-6 h-6 text-primary" />
                <div>
                  <h4 className="font-medium">Energy Efficiency</h4>
                  <p className="text-sm text-muted-foreground">Optimize consumption</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center justify-center"
        >
          <Card className="w-full max-w-md shadow-2xl border-0 bg-card/80 backdrop-blur-sm">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl">Welcome Back</CardTitle>
              <CardDescription>
                Sign in to access your NovaOne dashboard
              </CardDescription>
              
              {/* Demo Credentials */}
              <div className="mt-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-primary">Demo Credentials</span>
                </div>
                <div className="text-xs space-y-3 text-muted-foreground">
                  <div className="p-2 bg-card rounded border">
                    <div className="font-medium text-primary mb-1">Full Access (Admin)</div>
                    <div>Username: <Badge variant="outline" className="ml-1">admin</Badge></div>
                    <div>Password: <Badge variant="outline" className="ml-1">admin</Badge></div>
                  </div>
                  <div className="p-2 bg-card rounded border">
                    <div className="font-medium text-sidebar-accent mb-1">Limited Access (Test)</div>
                    <div>Username: <Badge variant="outline" className="ml-1">test</Badge></div>
                    <div>Password: <Badge variant="outline" className="ml-1">test</Badge></div>
                    <div className="text-xs text-muted-foreground mt-1">Dashboard & Settings only</div>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-sidebar-accent hover:opacity-90 transition-opacity"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Signing In...
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t text-center">
                <p className="text-xs text-muted-foreground">
                  © 2024 Ensor NovaOne Platform. All rights reserved.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}