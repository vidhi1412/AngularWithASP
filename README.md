# AngularWithASP

Full-stack web application built with an ASP.NET Core backend API (`AngularWithASP.Server`) and an Angular frontend (`angularwithasp.client`).

## Tech Stack
- **Backend**: ASP.NET Core (.NET 11)
- **Frontend**: Angular 21.2 (`@angular/core`, `@angular/cli`)
- **Integration**: `Microsoft.AspNetCore.SpaProxy` + Angular dev-server proxy (`src/proxy.conf.js`)

## Project Structure
```text
AngularWithASP/
├── AngularWithASP.slnx                # Visual Studio solution
├── AngularWithASP.Server/             # ASP.NET Core Web API
│   ├── Controllers/
│   │   └── WeatherForecastController.cs
│   ├── Properties/
│   │   └── launchSettings.json
│   ├── Program.cs
│   └── WeatherForecast.cs
└── angularwithasp.client/             # Angular SPA client
    ├── src/
    │   ├── app/
    │   │   ├── hello/                 # Hello child component (app-hello)
    │   │   ├── app.ts / app.html / app.css
    │   │   ├── app-module.ts
    │   │   └── app-routing-module.ts
    │   ├── index.html
    │   └── proxy.conf.js
    └── package.json
```

## Prerequisites
- [.NET SDK](https://dotnet.microsoft.com/download)
- [Node.js & npm](https://nodejs.org/)
- [Visual Studio 2022](https://visualstudio.microsoft.com/) (v17.8 or later with ASP.NET and web development workload) — optional if running via CLI

## Getting Started

### 1. Install client dependencies
```powershell
cd angularwithasp.client
npm install
cd ..
```

### 2. Run the application
**Option A: Visual Studio**
1. Open `AngularWithASP.slnx` in Visual Studio.
2. Ensure **Multiple startup projects** is enabled with both `AngularWithASP.Server` and `angularwithasp.client` set to **Start** (`AngularWithASP.Server` first).
3. Press **F5** (or click **Start**).

**Option B: Command Line (.NET CLI)**
```powershell
dotnet run --project AngularWithASP.Server/AngularWithASP.Server.csproj --launch-profile https
```

### 3. Open in Browser
- **Angular Frontend**: `http://localhost:54993`
- **ASP.NET Core API**: `https://localhost:7057/weatherforecast` (HTTP: `http://localhost:5062/weatherforecast`)

## Build & Test
```powershell
# Build backend + client solution
dotnet build AngularWithASP.Server/AngularWithASP.Server.csproj

# Build Angular production bundle
cd angularwithasp.client
npm run build

# Run Angular unit tests
npm test
```
