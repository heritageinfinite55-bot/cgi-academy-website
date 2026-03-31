// Module content data
const moduleContent = {
    1: {
        title: "Module 1: CGI Fundamentals",
        content: `
            <h2>Understanding Computer-Generated Imagery</h2>
            
            <h3>What is CGI?</h3>
            <p>CGI (Computer-Generated Imagery) refers to the creation of visual content using computer software. It encompasses everything from 3D models and animations to visual effects and digital environments.</p>
            
            <h3>Core Concepts You'll Learn:</h3>
            <ul>
                <li><strong>3D Modeling</strong> - Creating objects in 3D space using vertices, edges, and faces</li>
                <li><strong>Texturing</strong> - Adding surfaces and materials to 3D models</li>
                <li><strong>Lighting</strong> - Illuminating scenes to create mood and realism</li>
                <li><strong>Animation</strong> - Bringing objects to life through movement</li>
                <li><strong>Rendering</strong> - Converting 3D scenes into final 2D images or video</li>
            </ul>
            
            <h3>Industry Applications:</h3>
            <ul>
                <li><strong>Movies & TV</strong> - Visual effects, animated films, character animation</li>
                <li><strong>Video Games</strong> - 3D assets, environments, character models</li>
                <li><strong>Architecture</strong> - Building visualizations, interior design</li>
                <li><strong>Advertising</strong> - Product visualization, animated commercials</li>
                <li><strong>Medical</strong> - Surgical simulations, anatomical visualization</li>
            </ul>
            
            <div class="module-complete">
                <button onclick="completeModule(1)" class="btn-primary">Complete Module</button>
            </div>
        `
    },
    2: {
        title: "Module 2: Setting Up Your Workspace",
        content: `
            <h2>Installing and Configuring Blender</h2>
            
            <h3>Step 1: Download Blender</h3>
            <ol>
                <li>Visit <a href="https://blender.org" target="_blank">blender.org</a></li>
                <li>Click "Download Blender" button</li>
                <li>Choose your operating system (Windows, Mac, or Linux)</li>
                <li>Download the latest stable version</li>
            </ol>
            
            <h3>Step 2: Install Blender</h3>
            <ol>
                <li>Run the downloaded installer</li>
                <li>Follow the installation wizard</li>
                <li>Launch Blender when installation completes</li>
            </ol>
            
            <h3>Hardware Requirements:</h3>
            <ul>
                <li><strong>Minimum:</strong> 8GB RAM, decent graphics card</li>
                <li><strong>Recommended:</strong> 16GB+ RAM, NVIDIA/AMD graphics card with 4GB+ VRAM</li>
                <li><strong>Storage:</strong> At least 50GB free space</li>
            </ul>
            
            <h3>Blender Interface Tour:</h3>
            <ul>
                <li><strong>3D Viewport (center)</strong> - Your main workspace</li>
                <li><strong>Outliner (top right)</strong> - Scene objects and hierarchy</li>
                <li><strong>Properties panel (right)</strong> - Object settings and tools</li>
                <li><strong>Timeline (bottom)</strong> - Animation controls</li>
                <li><strong>Toolbar (left)</strong> - Modeling and editing tools</li>
            </ul>
            
            <h3>Basic Navigation:</h3>
            <ul>
                <li><strong>Middle Mouse Button + Drag</strong> - Rotate view</li>
                <li><strong>Shift + Middle Mouse Button + Drag</strong> - Pan view</li>
                <li><strong>Scroll Wheel</strong> - Zoom in/out</li>
                <li><strong>Number Pad 1</strong> - Front view</li>
                <li><strong>Number Pad 3</strong> - Side view</li>
                <li><strong>Number Pad 7</strong> - Top view</li>
                <li><strong>Number Pad 0</strong> - Camera view</li>
            </ul>
            
            <div class="module-complete">
                <button onclick="completeModule(2)" class="btn-primary">Complete Module</button>
            </div>
        `
    },
    3: {
        title: "Module 3: Your First 3D Project",
        content: `
            <h2>Creating Your First Animated Cube</h2>
            
            <h3>Step 1: Create Your First 3D Object</h3>
            <ol>
                <li>Open Blender (you'll see a default cube)</li>
                <li>Press <strong>X</strong> then <strong>Delete</strong> to remove the default cube</li>
                <li>Press <strong>Shift + A</strong> to open the Add menu</li>
                <li>Select <strong>Mesh → Cube</strong> to create a new cube</li>
            </ol>
            
            <h3>Step 2: Basic Transformations</h3>
            <ul>
                <li><strong>G</strong> - Grab/Move the object</li>
                <li><strong>R</strong> - Rotate the object</li>
                <li><strong>S</strong> - Scale the object</li>
                <li><strong>X, Y, or Z</strong> after G/R/S to constrain to axis</li>
            </ul>
            
            <h3>Step 3: Basic Animation</h3>
            <ol>
                <li>Go to frame 1 on the timeline (bottom)</li>
                <li>With your cube selected, press <strong>I</strong> to insert keyframe</li>
                <li>Select <strong>Location</strong> from the menu</li>
                <li>Go to frame 60 on the timeline</li>
                <li>Move your cube to a new position</li>
                <li>Press <strong>I</strong> again and select <strong>Location</strong></li>
                <li>Press <strong>Spacebar</strong> to play your animation</li>
            </ol>
            
            <h3>Step 4: Add Color/Material</h3>
            <ol>
                <li>Select your cube</li>
                <li>Go to the Materials tab in the Properties panel (right)</li>
                <li>Click <strong>New</strong> to create a new material</li>
                <li>Click the color box to choose your color</li>
                <li>Adjust the metallic and roughness values</li>
            </ol>
            
            <h3>Step 5: Basic Lighting</h3>
            <ol>
                <li>Press <strong>Shift + A → Light → Sun</strong></li>
                <li>Move the light using <strong>G</strong></li>
                <li>Rotate the light using <strong>R</strong></li>
                <li>In the Properties panel, adjust light strength</li>
            </ol>
            
            <h3>Step 6: Render Your Animation</h3>
            <ol>
                <li>Go to <strong>Render → Render Animation</strong></li>
                <li>Choose output location and file format</li>
                <li>Wait for rendering to complete</li>
            </ol>
            
            <div class="practice-exercise">
                <h4>Practice Exercise:</h4>
                <p>Try animating the cube to move in a square pattern, changing colors at each corner!</p>
            </div>
            
            <div class="module-complete">
                <button onclick="completeModule(3)" class="btn-primary">Complete Module</button>
            </div>
        `
    },
    4: {
        title: "Module 4: Modeling Fundamentals",
        content: `
            <h2>Mastering 3D Modeling</h2>
            
            <h3>Understanding Mesh Components:</h3>
            <ul>
                <li><strong>Vertices</strong> - Points in 3D space</li>
                <li><strong>Edges</strong> - Lines connecting vertices</li>
                <li><strong>Faces</strong> - Surfaces bounded by edges</li>
            </ul>
            
            <h3>Basic Modeling Tools:</h3>
            <ul>
                <li><strong>Extrude (E)</strong> - Extend faces/edges/vertices</li>
                <li><strong>Inset (I)</strong> - Create inset faces</li>
                <li><strong>Bevel (Ctrl+B)</strong> - Round edges and corners</li>
                <li><strong>Loop Cut (Ctrl+R)</strong> - Add edge loops</li>
                <li><strong>Knife Tool (K)</strong> - Cut custom shapes</li>
            </ul>
            
            <h3>Edit Mode vs Object Mode:</h3>
            <ul>
                <li><strong>Tab</strong> - Toggle between Object and Edit mode</li>
                <li><strong>Object Mode</strong> - Move, rotate, scale entire objects</li>
                <li><strong>Edit Mode</strong> - Modify vertices, edges, faces</li>
            </ul>
            
            <h3>Selection Methods:</h3>
            <ul>
                <li><strong>1</strong> - Vertex select mode</li>
                <li><strong>2</strong> - Edge select mode</li>
                <li><strong>3</strong> - Face select mode</li>
                <li><strong>A</strong> - Select all/deselect all</li>
                <li><strong>B</strong> - Box select</li>
                <li><strong>C</strong> - Circle select</li>
            </ul>
            
            <h3>Practice Exercise:</h3>
            <p>Create a simple table using extrusion and basic modeling tools.</p>
            
            <div class="module-complete">
                <button onclick="completeModule(4)" class="btn-primary">Complete Module</button>
            </div>
        `
    },
    5: {
        title: "Module 5: Animation Principles",
        content: `
            <h2>Learning Animation Fundamentals</h2>
            
            <h3>Key Animation Principles:</h3>
            <ul>
                <li><strong>Squash and Stretch</strong> - Add weight and flexibility</li>
                <li><strong>Anticipation</strong> - Prepare for action</li>
                <li><strong>Timing and Spacing</strong> - Control speed and rhythm</li>
                <li><strong>Follow Through</strong> - Parts continue moving after main action</li>
            </ul>
            
            <h3>Keyframe Animation:</h3>
            <ul>
                <li><strong>I</strong> - Insert keyframe</li>
                <li><strong>Alt+I</strong> - Delete keyframe</li>
                <li><strong>Timeline</strong> - View and edit keyframes</li>
                <li><strong>Dope Sheet</strong> - Fine-tune timing</li>
            </ul>
            
            <h3>Graph Editor:</h3>
            <p>Use the Graph Editor to control animation curves and create smooth, realistic motion.</p>
            
            <h3>Basic Rigging:</h3>
            <ul>
                <li>Create armatures (skeletons)</li>
                <li>Parent meshes to armatures</li>
                <li>Weight painting for deformation</li>
            </ul>
            
            <div class="module-complete">
                <button onclick="completeModule(5)" class="btn-primary">Complete Module</button>
            </div>
        `
    },
    6: {
        title: "Module 6: Materials & Textures",
        content: `
            <h2>Creating Realistic Materials</h2>
            
            <h3>UV Mapping Basics:</h3>
            <ul>
                <li>Unwrap 3D models to 2D space</li>
                <li>Apply 2D textures to 3D surfaces</li>
                <li>Use UV Editor for precise texture placement</li>
            </ul>
            
            <h3>Material Nodes:</h3>
            <ul>
                <li>Shader Editor for complex materials</li>
                <li>Combine textures and effects</li>
                <li>Create procedural materials</li>
            </ul>
            
            <h3>Texture Types:</h3>
            <ul>
                <li><strong>Diffuse/Albedo</strong> - Base color</li>
                <li><strong>Normal</strong> - Surface detail</li>
                <li><strong>Roughness</strong> - Surface smoothness</li>
                <li><strong>Metallic</strong> - Metal vs non-metal</li>
            </ul>
            
            <div class="module-complete">
                <button onclick="completeModule(6)" class="btn-primary">Complete Module</button>
            </div>
        `
    },
    7: {
        title: "Module 7: Lighting & Rendering",
        content: `
            <h2>Professional Lighting and Rendering</h2>
            
            <h3>Light Types:</h3>
            <ul>
                <li><strong>Sun</strong> - Directional light (like the sun)</li>
                <li><strong>Area</strong> - Soft, directional light</li>
                <li><strong>Point</strong> - Omnidirectional light source</li>
                <li><strong>Spot</strong> - Focused cone of light</li>
            </ul>
            
            <h3>Lighting Techniques:</h3>
            <ul>
                <li><strong>Three-Point Lighting</strong> - Key, fill, and rim lights</li>
                <li><strong>HDRI Lighting</strong> - Real-world environment lighting</li>
                <li><strong>Emission Materials</strong> - Objects that emit light</li>
            </ul>
            
            <h3>Render Settings:</h3>
            <ul>
                <li><strong>Eevee</strong> - Real-time rendering</li>
                <li><strong>Cycles</strong> - Photorealistic rendering</li>
                <li>Sample count and quality settings</li>
            </ul>
            
            <div class="module-complete">
                <button onclick="completeModule(7)" class="btn-primary">Complete Module</button>
            </div>
        `
    },
    8: {
        title: "Module 8: Your First CGI Movie",
        content: `
            <h2>Creating Your Complete CGI Short</h2>
            
            <h3>Pre-Production:</h3>
            <ul>
                <li>Write a simple story (30-60 seconds)</li>
                <li>Create storyboards with key scenes</li>
                <li>List all assets you need to create</li>
            </ul>
            
            <h3>Production:</h3>
            <ul>
                <li>Model all characters and environments</li>
                <li>Apply materials and textures</li>
                <li>Set up rigs for animated objects</li>
                <li>Animate all movements</li>
                <li>Light each scene</li>
            </ul>
            
            <h3>Post-Production:</h3>
            <ul>
                <li>Render final animation</li>
                <li>Add visual effects</li>
                <li>Color correction</li>
                <li>Add sound and music</li>
            </ul>
            
            <h3>Congratulations!</h3>
            <p>You've completed the CGI Academy course! You now have the skills to create amazing 3D animations and visual effects.</p>
            
            <div class="module-complete">
                <button onclick="completeModule(8)" class="btn-primary">Complete Course</button>
            </div>
        `
    }
};

// Project content data
const projectContent = {
    'bouncing-ball': {
        title: 'Bouncing Ball Project',
        content: `
            <h2>Project: Bouncing Ball Animation</h2>
            
            <h3>Objective:</h3>
            <p>Create a realistic bouncing ball animation that demonstrates basic animation principles.</p>
            
            <h3>Steps:</h3>
            <ol>
                <li>Create a UV Sphere (Shift + A → Mesh → UV Sphere)</li>
                <li>Apply a rubber-like material</li>
                <li>Animate the ball bouncing using keyframes</li>
                <li>Add squash and stretch for realism</li>
                <li>Include shadow and ground plane</li>
            </ol>
            
            <h3>Key Learning Points:</h3>
            <ul>
                <li>Timing and spacing</li>
                <li>Squash and stretch principle</li>
                <li>Physics simulation basics</li>
            </ul>
        `
    },
    'rotating-logo': {
        title: 'Rotating Logo Project',
        content: `
            <h2>Project: 3D Rotating Logo</h2>
            
            <h3>Objective:</h3>
            <p>Create an animated 3D logo with lighting effects.</p>
            
            <h3>Steps:</h3>
            <ol>
                <li>Create 3D text or import logo</li>
                <li>Apply metallic materials</li>
                <li>Animate rotation and movement</li>
                <li>Set up dramatic lighting</li>
                <li>Add particle effects if desired</li>
            </ol>
        `
    },
    'simple-scene': {
        title: 'Simple Scene Project',
        content: `
            <h2>Project: Complete 3D Scene</h2>
            
            <h3>Objective:</h3>
            <p>Build a complete environment with camera animation.</p>
            
            <h3>Steps:</h3>
            <ol>
                <li>Create ground plane and background</li>
                <li>Add multiple objects (trees, rocks, buildings)</li>
                <li>Set up environmental lighting</li>
                <li>Animate camera movement through scene</li>
                <li>Render final animation</li>
            </ol>
        `
    }
};

// Resource content data
const resourceContent = {
    'videos': {
        title: 'Video Tutorials',
        content: `
            <h2>Recommended YouTube Channels</h2>
            
            <h3>Beginner Friendly:</h3>
            <ul>
                <li><strong>Blender Guru</strong> - Comprehensive tutorials for all levels</li>
                <li><strong>Ducky 3D</strong> - Creative and fun Blender tutorials</li>
                <li><strong>CG Geek</strong> - Intermediate to advanced techniques</li>
            </ul>
            
            <h3>Advanced Learning:</h3>
            <ul>
                <li><strong>Ian Hubert</strong> - Professional workflows and techniques</li>
                <li><strong>Blender Cookie</strong> - In-depth project-based learning</li>
            </ul>
        `
    },
    'docs': {
        title: 'Documentation',
        content: `
            <h2>Essential Documentation</h2>
            
            <ul>
                <li><a href="https://docs.blender.org" target="_blank">Official Blender Manual</a></li>
                <li><a href="https://blender.stackexchange.com" target="_blank">Blender Stack Exchange</a></li>
                <li><a href="https://polyhaven.com" target="_blank">Free HDRI and Textures</a></li>
            </ul>
        `
    },
    'community': {
        title: 'Community Resources',
        content: `
            <h2>Join the Community</h2>
            
            <ul>
                <li><strong>Blender Artists Forum</strong> - Get feedback and help</li>
                <li><strong>Reddit r/blender</strong> - Community support</li>
                <li><strong>Blender Discord</strong> - Real-time help and chat</li>
                <li><strong>ArtStation</strong> - Portfolio and inspiration</li>
            </ul>
        `
    }
};

// Progress tracking
let completedModules = JSON.parse(localStorage.getItem('completedModules')) || [];

// Initialize progress on page load
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    updateModuleStatus();
});

// Open module modal
function openModule(moduleNumber) {
    const modal = document.getElementById('moduleModal');
    const content = document.getElementById('moduleContent');
    
    if (moduleContent[moduleNumber]) {
        content.innerHTML = moduleContent[moduleNumber].content;
        modal.style.display = 'block';
    }
}

// Open project modal
function openProject(projectId) {
    const modal = document.getElementById('moduleModal');
    const content = document.getElementById('moduleContent');
    
    if (projectContent[projectId]) {
        content.innerHTML = projectContent[projectId].content;
        modal.style.display = 'block';
    }
}

// Open resource modal
function openResource(resourceId) {
    const modal = document.getElementById('moduleModal');
    const content = document.getElementById('moduleContent');
    
    if (resourceContent[resourceId]) {
        content.innerHTML = resourceContent[resourceId].content;
        modal.style.display = 'block';
    }
}

// Close modal
function closeModal() {
    document.getElementById('moduleModal').style.display = 'none';
}

// Complete module
function completeModule(moduleNumber) {
    if (!completedModules.includes(moduleNumber)) {
        completedModules.push(moduleNumber);
        localStorage.setItem('completedModules', JSON.stringify(completedModules));
        updateProgress();
        updateModuleStatus();
        closeModal();
        
        // Show success message
        showNotification(`Module ${moduleNumber} completed! 🎉`);
    }
}

// Update progress bar
function updateProgress() {
    const totalModules = 8;
    const completedCount = completedModules.length;
    const percentage = (completedCount / totalModules) * 100;
    
    document.getElementById('progressFill').style.width = percentage + '%';
    document.getElementById('completedModules').textContent = completedCount;
    document.getElementById('totalModules').textContent = totalModules;
}

// Update module status icons
function updateModuleStatus() {
    const moduleCards = document.querySelectorAll('.module-card');
    
    moduleCards.forEach(card => {
        const moduleNumber = parseInt(card.dataset.module);
        const statusIcon = card.querySelector('.module-status i');
        
        if (completedModules.includes(moduleNumber)) {
            statusIcon.className = 'fas fa-check-circle';
            statusIcon.style.color = '#10b981';
        } else if (moduleNumber === 1 || completedModules.includes(moduleNumber - 1)) {
            statusIcon.className = 'fas fa-unlock';
            statusIcon.style.color = '#6366f1';
        } else {
            statusIcon.className = 'fas fa-lock';
            statusIcon.style.color = '#f59e0b';
        }
    });
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #10b981, #6366f1);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        animation: slideIn 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Mobile menu toggle
document.querySelector('.hamburger').addEventListener('click', function() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('moduleModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .module-complete {
        margin-top: 2rem;
        text-align: center;
    }
    
    .practice-exercise {
        background: rgba(99, 102, 241, 0.1);
        border-left: 4px solid #6366f1;
        padding: 1rem;
        margin: 2rem 0;
        border-radius: 8px;
    }
`;
document.head.appendChild(style);
