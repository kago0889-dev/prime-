#!/bin/bash

# ===========================================
# Prime Returns Deployment Script
# ===========================================

echo "=========================================="
echo "  Prime Returns - Deployment Script"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}Error: Node.js is not installed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js $(node -v) detected${NC}"

# Check npm
if ! command -v npm &> /dev/null; then
    echo -e "${RED}Error: npm is not installed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ npm $(npm -v) detected${NC}"

# Install dependencies
echo ""
echo "Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo -e "${RED}Error: Failed to install dependencies${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Dependencies installed${NC}"

# Build project
echo ""
echo "Building project..."
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}Error: Build failed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Build successful${NC}"

# Check if dist folder exists
if [ ! -d "dist" ]; then
    echo -e "${RED}Error: dist folder not found${NC}"
    exit 1
fi

echo ""
echo -e "${GREEN}=========================================="
echo "  Build Complete!"
echo "==========================================${NC}"
echo ""
echo "Your application is ready in the 'dist' folder."
echo ""
echo "Next steps:"
echo "1. For Railway: Push to GitHub and connect"
echo "2. For HostPinnacle: Upload 'dist' folder"
echo "3. For VPS: Run 'pm2 start ecosystem.config.js'"
echo "4. For Docker: Run 'docker-compose up -d'"
echo ""
echo "Don't forget to:"
echo "- Configure .env file"
echo "- Set up database"
echo "- Configure Paystack keys"
echo "- Set up SSL certificate"
echo ""
