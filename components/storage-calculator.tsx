"use client"

import { useState, useRef, useEffect } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Box, Environment } from "@react-three/drei"
import { Plus, X, Search, Minus } from "lucide-react"
import * as THREE from "three"

const FurnitureIcon3D = ({ itemId }) => {
  const renderFurniture = () => {
    // Beds and Mattresses
    if (itemId.includes("bed") || itemId.includes("mattress") || itemId === "cot") {
      return (
        <group>
          {/* Mattress */}
          <Box args={[0.8, 0.15, 1]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#8b5cf6" />
          </Box>
          {/* Headboard */}
          {itemId.includes("bed") && (
            <Box args={[0.8, 0.4, 0.1]} position={[0, 0.2, -0.5]}>
              <meshStandardMaterial color="#6d28d9" />
            </Box>
          )}
        </group>
      )
    }

    // Sofas
    if (itemId.includes("sofa")) {
      const width = itemId.includes("3-seater") ? 1.2 : 0.9
      return (
        <group>
          {/* Seat */}
          <Box args={[width, 0.2, 0.5]} position={[0, -0.1, 0]}>
            <meshStandardMaterial color="#f59e0b" />
          </Box>
          {/* Backrest */}
          <Box args={[width, 0.4, 0.1]} position={[0, 0.1, -0.2]}>
            <meshStandardMaterial color="#d97706" />
          </Box>
          {/* Left armrest */}
          <Box args={[0.1, 0.3, 0.5]} position={[-width / 2, 0, 0]}>
            <meshStandardMaterial color="#d97706" />
          </Box>
          {/* Right armrest */}
          <Box args={[0.1, 0.3, 0.5]} position={[width / 2, 0, 0]}>
            <meshStandardMaterial color="#d97706" />
          </Box>
        </group>
      )
    }

    // Tables
    if (itemId.includes("table")) {
      const isLarge = itemId.includes("dining")
      const size = isLarge ? 1 : 0.7
      return (
        <group>
          {/* Table top */}
          <Box args={[size, 0.08, size * 0.6]} position={[0, 0.2, 0]}>
            <meshStandardMaterial color="#8b4513" />
          </Box>
          {/* Legs */}
          {[
            [-size / 2.5, -0.1, -size * 0.25],
            [size / 2.5, -0.1, -size * 0.25],
            [-size / 2.5, -0.1, size * 0.25],
            [size / 2.5, -0.1, size * 0.25],
          ].map((pos, i) => (
            <Box key={i} args={[0.05, 0.4, 0.05]} position={pos}>
              <meshStandardMaterial color="#654321" />
            </Box>
          ))}
        </group>
      )
    }

    // Chairs
    if (itemId.includes("chair")) {
      return (
        <group>
          {/* Seat */}
          <Box args={[0.4, 0.08, 0.4]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#f59e0b" />
          </Box>
          {/* Backrest */}
          <Box args={[0.4, 0.5, 0.08]} position={[0, 0.25, -0.16]}>
            <meshStandardMaterial color="#d97706" />
          </Box>
          {/* Legs */}
          {[
            [-0.15, -0.2, -0.15],
            [0.15, -0.2, -0.15],
            [-0.15, -0.2, 0.15],
            [0.15, -0.2, 0.15],
          ].map((pos, i) => (
            <Box key={i} args={[0.05, 0.3, 0.05]} position={pos}>
              <meshStandardMaterial color="#654321" />
            </Box>
          ))}
        </group>
      )
    }

    // TV Stand
    if (itemId === "tv-stand") {
      return (
        <group>
          {/* Main cabinet */}
          <Box args={[1, 0.3, 0.3]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#4b5563" />
          </Box>
          {/* Legs */}
          {[
            [-0.4, -0.25, -0.1],
            [0.4, -0.25, -0.1],
            [-0.4, -0.25, 0.1],
            [0.4, -0.25, 0.1],
          ].map((pos, i) => (
            <Box key={i} args={[0.05, 0.2, 0.05]} position={pos}>
              <meshStandardMaterial color="#1f2937" />
            </Box>
          ))}
        </group>
      )
    }

    // Bookshelf
    if (itemId === "bookshelf") {
      return (
        <group>
          {/* Frame */}
          <Box args={[0.6, 1.2, 0.25]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#8b4513" />
          </Box>
          {/* Shelves */}
          {[-0.4, -0.1, 0.2, 0.5].map((y, i) => (
            <Box key={i} args={[0.55, 0.03, 0.24]} position={[0, y, 0]}>
              <meshStandardMaterial color="#654321" />
            </Box>
          ))}
        </group>
      )
    }

    // Refrigerator
    if (itemId === "refrigerator") {
      return (
        <group>
          {/* Main body */}
          <Box args={[0.5, 1, 0.5]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#e5e7eb" metalness={0.6} roughness={0.3} />
          </Box>
          {/* Freezer door line */}
          <Box args={[0.51, 0.02, 0.51]} position={[0, 0.2, 0]}>
            <meshStandardMaterial color="#9ca3af" />
          </Box>
          {/* Handle */}
          <Box args={[0.05, 0.3, 0.05]} position={[0.27, 0, 0.27]}>
            <meshStandardMaterial color="#6b7280" metalness={0.8} />
          </Box>
        </group>
      )
    }

    // Microwave
    if (itemId === "microwave") {
      return (
        <group>
          {/* Body */}
          <Box args={[0.6, 0.35, 0.4]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#e5e7eb" />
          </Box>
          {/* Door/Window */}
          <Box args={[0.35, 0.25, 0.02]} position={[-0.05, 0, 0.21]}>
            <meshStandardMaterial color="#1f2937" transparent opacity={0.3} />
          </Box>
          {/* Control panel */}
          <Box args={[0.15, 0.25, 0.02]} position={[0.2, 0, 0.21]}>
            <meshStandardMaterial color="#374151" />
          </Box>
        </group>
      )
    }

    // Washing Machine / Dryer
    if (itemId === "washing-machine" || itemId === "dryer") {
      return (
        <group>
          {/* Body */}
          <Box args={[0.5, 0.7, 0.5]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#f3f4f6" />
          </Box>
          {/* Door/Window */}
          <Box args={[0.35, 0.35, 0.02]} position={[0, 0.05, 0.26]} rotation={[0, 0, 0]}>
            <meshStandardMaterial color="#1f2937" transparent opacity={0.4} />
          </Box>
          {/* Control panel */}
          <Box args={[0.45, 0.1, 0.02]} position={[0, 0.32, 0.26]}>
            <meshStandardMaterial color="#9ca3af" />
          </Box>
        </group>
      )
    }

    // Piano
    if (itemId === "piano") {
      return (
        <group>
          {/* Body */}
          <Box args={[1, 0.8, 0.5]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#1f2937" />
          </Box>
          {/* Keyboard */}
          <Box args={[0.9, 0.05, 0.2]} position={[0, -0.3, 0.3]}>
            <meshStandardMaterial color="#f3f4f6" />
          </Box>
          {/* Music stand */}
          <Box args={[0.8, 0.4, 0.02]} position={[0, 0.5, 0]}>
            <meshStandardMaterial color="#1f2937" />
          </Box>
        </group>
      )
    }

    // BBQ
    if (itemId === "bbq") {
      return (
        <group>
          {/* Main grill body */}
          <Box args={[0.8, 0.3, 0.5]} position={[0, 0.1, 0]}>
            <meshStandardMaterial color="#1f2937" />
          </Box>
          {/* Lid */}
          <Box args={[0.8, 0.15, 0.5]} position={[0, 0.32, 0]} rotation={[-0.3, 0, 0]}>
            <meshStandardMaterial color="#374151" />
          </Box>
          {/* Legs */}
          {[
            [-0.3, -0.3, -0.2],
            [0.3, -0.3, -0.2],
            [-0.3, -0.3, 0.2],
            [0.3, -0.3, 0.2],
          ].map((pos, i) => (
            <Box key={i} args={[0.05, 0.5, 0.05]} position={pos}>
              <meshStandardMaterial color="#1f2937" />
            </Box>
          ))}
        </group>
      )
    }

    // Vacuum Cleaner
    if (itemId === "vacuum-cleaner") {
      return (
        <group>
          {/* Body */}
          <Box args={[0.25, 0.6, 0.25]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#ef4444" />
          </Box>
          {/* Handle */}
          <Box args={[0.05, 0.4, 0.05]} position={[0, 0.5, 0]} rotation={[0.3, 0, 0]}>
            <meshStandardMaterial color="#9ca3af" />
          </Box>
          {/* Base */}
          <Box args={[0.3, 0.1, 0.35]} position={[0, -0.35, 0.05]}>
            <meshStandardMaterial color="#1f2937" />
          </Box>
        </group>
      )
    }

    // Default fallback - simple box
    return (
      <Box args={[0.6, 0.6, 0.6]}>
        <meshStandardMaterial color="#3b82f6" />
      </Box>
    )
  }

  return (
    <Canvas camera={{ position: [1.5, 1.5, 1.5], fov: 50 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 2, 2]} intensity={0.8} />
      <group rotation={[0, Math.PI / 4, 0]}>{renderFurniture()}</group>
    </Canvas>
  )
}

const RealisticFurniture = ({ item, position }) => {
  const groupRef = useRef()

  // Wood material
  const woodMaterial = new THREE.MeshStandardMaterial({
    color: "#8b6f47",
    roughness: 0.8,
    metalness: 0.1,
  })

  const darkWoodMaterial = new THREE.MeshStandardMaterial({
    color: "#654321",
    roughness: 0.7,
    metalness: 0.1,
  })

  const fabricMaterial = new THREE.MeshStandardMaterial({
    color: "#4a90a4",
    roughness: 0.9,
    metalness: 0,
  })

  const mattressMaterial = new THREE.MeshStandardMaterial({
    color: "#e8e8e8",
    roughness: 0.8,
    metalness: 0,
  })

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: "#c0c0c0",
    roughness: 0.3,
    metalness: 0.8,
  })

  // Convert inches to meters (1 inch = 0.0254 meters) and scale for visualization
  const scale = 0.015 // Scale factor for better visualization
  const width = (item.width || 20) * scale
  const height = (item.height || 20) * scale
  const depth = (item.depth || 20) * scale

  const renderFurniture = () => {
    const itemId = item.id

    // Beds
    if (itemId.includes("bed") && !itemId.includes("base")) {
      return (
        <group>
          {/* Mattress */}
          <mesh position={[0, height * 0.3, 0]} castShadow receiveShadow>
            <boxGeometry args={[width * 0.95, height * 0.4, depth * 0.95]} />
            <primitive object={mattressMaterial} attach="material" />
          </mesh>
          {/* Bed frame */}
          <mesh position={[0, height * 0.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[width, height * 0.15, depth]} />
            <primitive object={darkWoodMaterial} attach="material" />
          </mesh>
          {/* Headboard */}
          <mesh position={[0, height * 0.5, -depth * 0.48]} castShadow receiveShadow>
            <boxGeometry args={[width, height * 0.6, depth * 0.08]} />
            <primitive object={woodMaterial} attach="material" />
          </mesh>
          {/* Legs */}
          {[
            [-width * 0.45, -height * 0.15, -depth * 0.45],
            [width * 0.45, -height * 0.15, -depth * 0.45],
            [-width * 0.45, -height * 0.15, depth * 0.45],
            [width * 0.45, -height * 0.15, depth * 0.45],
          ].map((pos, i) => (
            <mesh key={i} position={pos} castShadow receiveShadow>
              <boxGeometry args={[width * 0.08, height * 0.3, depth * 0.08]} />
              <primitive object={darkWoodMaterial} attach="material" />
            </mesh>
          ))}
        </group>
      )
    }

    // Mattresses
    if (itemId.includes("mattress")) {
      return (
        <group>
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[width, height, depth]} />
            <primitive object={mattressMaterial} attach="material" />
          </mesh>
          {/* Quilted pattern effect */}
          <mesh position={[0, height * 0.51, 0]} castShadow>
            <boxGeometry args={[width * 0.9, height * 0.02, depth * 0.9]} />
            <meshStandardMaterial color="#d0d0d0" roughness={0.9} />
          </mesh>
        </group>
      )
    }

    // Sofas
    if (itemId.includes("sofa")) {
      return (
        <group>
          {/* Seat cushions */}
          <mesh position={[0, height * 0.3, 0]} castShadow receiveShadow>
            <boxGeometry args={[width * 0.9, height * 0.35, depth * 0.7]} />
            <primitive object={fabricMaterial} attach="material" />
          </mesh>
          {/* Backrest */}
          <mesh position={[0, height * 0.6, -depth * 0.3]} castShadow receiveShadow>
            <boxGeometry args={[width * 0.9, height * 0.5, depth * 0.2]} />
            <primitive object={fabricMaterial} attach="material" />
          </mesh>
          {/* Left armrest */}
          <mesh position={[-width * 0.42, height * 0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[width * 0.15, height * 0.45, depth * 0.7]} />
            <primitive object={fabricMaterial} attach="material" />
          </mesh>
          {/* Right armrest */}
          <mesh position={[width * 0.42, height * 0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[width * 0.15, height * 0.45, depth * 0.7]} />
            <primitive object={fabricMaterial} attach="material" />
          </mesh>
          {/* Base */}
          <mesh position={[0, height * 0.08, 0]} castShadow receiveShadow>
            <boxGeometry args={[width, height * 0.15, depth * 0.8]} />
            <primitive object={darkWoodMaterial} attach="material" />
          </mesh>
        </group>
      )
    }

    // Tables
    if (itemId.includes("table")) {
      return (
        <group>
          {/* Table top */}
          <mesh position={[0, height * 0.7, 0]} castShadow receiveShadow>
            <boxGeometry args={[width, height * 0.1, depth]} />
            <primitive object={woodMaterial} attach="material" />
          </mesh>
          {/* Legs */}
          {[
            [-width * 0.42, height * 0.3, -depth * 0.42],
            [width * 0.42, height * 0.3, -depth * 0.42],
            [-width * 0.42, height * 0.3, depth * 0.42],
            [width * 0.42, height * 0.3, depth * 0.42],
          ].map((pos, i) => (
            <mesh key={i} position={pos} castShadow receiveShadow>
              <boxGeometry args={[width * 0.08, height * 0.6, depth * 0.08]} />
              <primitive object={darkWoodMaterial} attach="material" />
            </mesh>
          ))}
        </group>
      )
    }

    // Chairs
    if (itemId.includes("chair")) {
      return (
        <group>
          {/* Seat */}
          <mesh position={[0, height * 0.4, 0]} castShadow receiveShadow>
            <boxGeometry args={[width, height * 0.12, depth * 0.9]} />
            <primitive object={fabricMaterial} attach="material" />
          </mesh>
          {/* Backrest */}
          <mesh position={[0, height * 0.65, -depth * 0.4]} castShadow receiveShadow>
            <boxGeometry args={[width, height * 0.5, depth * 0.12]} />
            <primitive object={fabricMaterial} attach="material" />
          </mesh>
          {/* Legs */}
          {[
            [-width * 0.4, height * 0.15, -depth * 0.35],
            [width * 0.4, height * 0.15, -depth * 0.35],
            [-width * 0.4, height * 0.15, depth * 0.35],
            [width * 0.4, height * 0.15, depth * 0.35],
          ].map((pos, i) => (
            <mesh key={i} position={pos} castShadow receiveShadow>
              <boxGeometry args={[width * 0.08, height * 0.35, depth * 0.08]} />
              <primitive object={darkWoodMaterial} attach="material" />
            </mesh>
          ))}
        </group>
      )
    }

    // Bookshelf
    if (itemId === "bookshelf") {
      return (
        <group>
          {/* Frame sides */}
          <mesh position={[-width * 0.45, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[width * 0.08, height, depth]} />
            <primitive object={woodMaterial} attach="material" />
          </mesh>
          <mesh position={[width * 0.45, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[width * 0.08, height, depth]} />
            <primitive object={woodMaterial} attach="material" />
          </mesh>
          {/* Back panel */}
          <mesh position={[0, 0, -depth * 0.48]} castShadow receiveShadow>
            <boxGeometry args={[width * 0.9, height, depth * 0.04]} />
            <primitive object={woodMaterial} attach="material" />
          </mesh>
          {/* Shelves */}
          {[-0.35, -0.15, 0.05, 0.25, 0.45].map((yOffset, i) => (
            <mesh key={i} position={[0, height * yOffset, 0]} castShadow receiveShadow>
              <boxGeometry args={[width * 0.9, height * 0.05, depth]} />
              <primitive object={darkWoodMaterial} attach="material" />
            </mesh>
          ))}
        </group>
      )
    }

    // Appliances (Refrigerator, Microwave, Washing Machine, Dryer)
    if (itemId === "refrigerator" || itemId === "microwave" || itemId === "washing-machine" || itemId === "dryer") {
      return (
        <group>
          {/* Main body */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[width, height, depth]} />
            <meshStandardMaterial color="#f0f0f0" roughness={0.2} metalness={0.6} />
          </mesh>
          {/* Door line/detail */}
          <mesh position={[0, 0, depth * 0.51]} castShadow>
            <boxGeometry args={[width * 0.95, height * 0.95, depth * 0.02]} />
            <meshStandardMaterial color="#e0e0e0" roughness={0.3} metalness={0.5} />
          </mesh>
          {/* Handle */}
          <mesh position={[width * 0.35, 0, depth * 0.53]} castShadow>
            <boxGeometry args={[width * 0.08, height * 0.4, depth * 0.04]} />
            <primitive object={metalMaterial} attach="material" />
          </mesh>
        </group>
      )
    }

    // TV Stand
    if (itemId === "tv-stand") {
      return (
        <group>
          {/* Main cabinet */}
          <mesh position={[0, height * 0.3, 0]} castShadow receiveShadow>
            <boxGeometry args={[width, height * 0.5, depth]} />
            <primitive object={woodMaterial} attach="material" />
          </mesh>
          {/* Legs */}
          {[
            [-width * 0.4, -height * 0.15, -depth * 0.35],
            [width * 0.4, -height * 0.15, -depth * 0.35],
            [-width * 0.4, -height * 0.15, depth * 0.35],
            [width * 0.4, -height * 0.15, depth * 0.35],
          ].map((pos, i) => (
            <mesh key={i} position={pos} castShadow receiveShadow>
              <boxGeometry args={[width * 0.06, height * 0.3, depth * 0.06]} />
              <primitive object={darkWoodMaterial} attach="material" />
            </mesh>
          ))}
        </group>
      )
    }

    // Default box for other items
    return (
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <primitive object={woodMaterial} attach="material" />
      </mesh>
    )
  }

  return (
    <group ref={groupRef} position={position}>
      {renderFurniture()}
    </group>
  )
}

const packItems = (items, storageWidth, storageDepth) => {
  const packed = []
  const scale = 0.015

  let currentX = -storageWidth / 2 + 0.3
  let currentZ = -storageDepth / 2 + 0.3
  let currentRowHeight = 0
  let currentY = 0.1

  items.forEach((item) => {
    for (let i = 0; i < item.quantity; i++) {
      const itemWidth = (item.width || 20) * scale
      const itemHeight = (item.height || 20) * scale
      const itemDepth = (item.depth || 20) * scale

      // Check if item fits in current row
      if (currentX + itemWidth / 2 > storageWidth / 2 - 0.3) {
        // Move to next row
        currentX = -storageWidth / 2 + 0.3
        currentZ += currentRowHeight + 0.2
        currentRowHeight = 0

        // Check if we need to stack vertically
        if (currentZ + itemDepth / 2 > storageDepth / 2 - 0.3) {
          currentZ = -storageDepth / 2 + 0.3
          currentY += 1.2 // Stack on top
        }
      }

      packed.push({
        item,
        position: [currentX + itemWidth / 2, currentY + itemHeight / 2, currentZ + itemDepth / 2],
      })

      currentX += itemWidth + 0.15 // Add spacing
      currentRowHeight = Math.max(currentRowHeight, itemDepth)
    }
  })

  return packed
}

const StorageCalculator = () => {
  const [selectedCategory, setSelectedCategory] = useState("BEDROOM")
  const [selectedItems, setSelectedItems] = useState([])
  const [showCustomModal, setShowCustomModal] = useState(false)
  const [hasCalculated, setHasCalculated] = useState(false)
  const [itemQuantities, setItemQuantities] = useState({})
  const [recommendations, setRecommendations] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  const [storageDimensions, setStorageDimensions] = useState({
    width: 3.5,
    depth: 3.5,
    height: 4,
  })
  const [customItem, setCustomItem] = useState({
    name: "",
    weight: "",
    width: "",
    depth: "",
    height: "",
  })

  const catalogItems = {
    BEDROOM: [
      { id: "cot", name: "Cot", width: 30, height: 16, depth: 75 },
      { id: "single-mattress", name: "Single mattress", width: 39, height: 8, depth: 75 },
      { id: "queen-king-mattress", name: "Queen/King mattress", width: 60, height: 8, depth: 80 },
      { id: "bed-base-ensemble", name: "Bed base (ensemble)", width: 60, height: 12, depth: 80 },
      { id: "bed-base-frame", name: "Bed base (frame)", width: 60, height: 8, depth: 80 },
      { id: "single-bed", name: "Single Bed", width: 39, height: 20, depth: 75 },
      { id: "queen-king-bed", name: "Queen / King Bed", width: 60, height: 20, depth: 80 },
    ],
    LIVING_ROOM: [
      { id: "sofa-2-seater", name: "Sofa (2-seater)", width: 60, height: 32, depth: 32 },
      { id: "sofa-3-seater", name: "Sofa (3-seater)", width: 84, height: 32, depth: 32 },
      { id: "coffee-table", name: "Coffee Table", width: 48, height: 16, depth: 24 },
      { id: "tv-stand", name: "TV Stand", width: 60, height: 20, depth: 16 },
      { id: "bookshelf", name: "Bookshelf", width: 32, height: 72, depth: 12 },
    ],
    KITCHEN: [
      { id: "refrigerator", name: "Refrigerator", width: 28, height: 68, depth: 32 },
      { id: "microwave", name: "Microwave", width: 24, height: 14, depth: 18 },
      { id: "dining-table", name: "Dining Table", width: 72, height: 30, depth: 36 },
      { id: "dining-chair", name: "Dining Chair", width: 18, height: 32, depth: 20 },
    ],
    OTHER: [
      { id: "washing-machine", name: "Washing Machine", width: 27, height: 36, depth: 28 },
      { id: "dryer", name: "Dryer", width: 27, height: 36, depth: 28 },
      { id: "piano", name: "Piano", width: 58, height: 40, depth: 24 },
      { id: "bbq", name: "BBQ", width: 48, height: 36, depth: 24 },
      { id: "vacuum-cleaner", name: "Vacuum Cleaner", width: 12, height: 44, depth: 14 },
    ],
  }

  const categories = [
    { id: "QUICK_QUOTE", label: "QUICK QUOTE", color: "bg-white text-blue-600 border-blue-600" },
    { id: "BEDROOM", label: "BEDROOM", color: "bg-blue-500 text-white" },
    { id: "LIVING_ROOM", label: "LIVING ROOM", color: "bg-white text-gray-700 border-gray-300" },
    { id: "KITCHEN", label: "KITCHEN", color: "bg-white text-gray-700 border-gray-300" },
    { id: "OTHER", label: "OTHER", color: "bg-white text-gray-700 border-gray-300" },
  ]

  const roomSizes = [
    { id: "1-bedroom", label: "1 Bedroom", active: false },
    { id: "2-bedroom", label: "2 Bedroom", active: false },
    { id: "3-bedroom", label: "3 Bedroom", active: false },
    { id: "4-bedroom", label: "4 Bedroom", active: false },
    { id: "5-bedroom", label: "5+ Bedroom", active: false },
  ]

  // NOTE: The original 'recommendations' array is replaced by the 'recommendations' state initialized as empty.
  // The UI section that used this array will now conditionally render based on the 'recommendations' state.
  // The dummy data for recommendations is removed as it's now fetched via webhook.

  const bedroomPresets = {
    "1-bedroom": [
      { id: "queen-king-bed", quantity: 1 },
      { id: "single-mattress", quantity: 1 },
      { id: "sofa-2-seater", quantity: 1 },
      { id: "coffee-table", quantity: 1 },
      { id: "tv-stand", quantity: 1 },
      { id: "dining-table", quantity: 1 },
      { id: "dining-chair", quantity: 2 },
      { id: "refrigerator", quantity: 1 },
      { id: "washing-machine", quantity: 1 },
    ],
    "2-bedroom": [
      { id: "queen-king-bed", quantity: 1 },
      { id: "single-bed", quantity: 1 },
      { id: "single-mattress", quantity: 2 },
      { id: "sofa-3-seater", quantity: 1 },
      { id: "sofa-2-seater", quantity: 1 },
      { id: "coffee-table", quantity: 1 },
      { id: "tv-stand", quantity: 1 },
      { id: "bookshelf", quantity: 1 },
      { id: "dining-table", quantity: 1 },
      { id: "dining-chair", quantity: 4 },
      { id: "refrigerator", quantity: 1 },
      { id: "washing-machine", quantity: 1 },
      { id: "dryer", quantity: 1 },
    ],
    "3-bedroom": [
      { id: "queen-king-bed", quantity: 2 },
      { id: "single-bed", quantity: 1 },
      { id: "single-mattress", quantity: 3 },
      { id: "sofa-3-seater", quantity: 1 },
      { id: "sofa-2-seater", quantity: 1 },
      { id: "coffee-table", quantity: 2 },
      { id: "tv-stand", quantity: 1 },
      { id: "bookshelf", quantity: 2 },
      { id: "dining-table", quantity: 1 },
      { id: "dining-chair", quantity: 6 },
      { id: "refrigerator", quantity: 1 },
      { id: "washing-machine", quantity: 1 },
      { id: "dryer", quantity: 1 },
      { id: "microwave", quantity: 1 },
    ],
    "4-bedroom": [
      { id: "queen-king-bed", quantity: 2 },
      { id: "single-bed", quantity: 2 },
      { id: "single-mattress", quantity: 4 },
      { id: "sofa-3-seater", quantity: 1 },
      { id: "sofa-2-seater", quantity: 1 },
      { id: "coffee-table", quantity: 2 },
      { id: "tv-stand", quantity: 2 },
      { id: "bookshelf", quantity: 3 },
      { id: "dining-table", quantity: 1 },
      { id: "dining-chair", quantity: 8 },
      { id: "refrigerator", quantity: 1 },
      { id: "washing-machine", quantity: 1 },
      { id: "dryer", quantity: 1 },
      { id: "microwave", quantity: 1 },
      { id: "piano", quantity: 1 },
    ],
    "5-bedroom": [
      { id: "queen-king-bed", quantity: 3 },
      { id: "single-bed", quantity: 2 },
      { id: "single-mattress", quantity: 5 },
      { id: "sofa-3-seater", quantity: 2 },
      { id: "sofa-2-seater", quantity: 1 },
      { id: "coffee-table", quantity: 3 },
      { id: "tv-stand", quantity: 2 },
      { id: "bookshelf", quantity: 4 },
      { id: "dining-table", quantity: 1 },
      { id: "dining-chair", quantity: 10 },
      { id: "refrigerator", quantity: 1 },
      { id: "washing-machine", quantity: 1 },
      { id: "dryer", quantity: 1 },
      { id: "microwave", quantity: 1 },
      { id: "piano", quantity: 1 },
      { id: "bbq", quantity: 1 },
    ],
  }

  // Animated 3D item component that drops into the storage unit
  const AnimatedItem = ({ item, position, delay = 0 }) => {
    const meshRef = useRef()
    const [hasDropped, setHasDropped] = useState(false)
    const startY = 8 // Start position above the storage unit
    const targetY = position[1] // Final Y position

    useEffect(() => {
      // Reset animation when item changes
      setHasDropped(false)
      if (meshRef.current) {
        meshRef.current.position.y = startY
      }
    }, [item.id])

    useFrame((state, delta) => {
      if (meshRef.current && !hasDropped) {
        const currentY = meshRef.current.position.y
        if (currentY > targetY) {
          // Drop animation with gravity effect
          const dropSpeed = 8 * delta
          meshRef.current.position.y = Math.max(targetY, currentY - dropSpeed)

          // Add slight bounce effect when landing
          if (meshRef.current.position.y <= targetY) {
            setHasDropped(true)
            meshRef.current.position.y = targetY
          }
        }
      }
    })

    // Convert inches to 3D units (scale down)
    const scaleX = (item.width || 20) / 20
    const scaleY = (item.height || 20) / 20
    const scaleZ = (item.depth || 20) / 20

    // Get color based on item category
    const getItemColor = (itemId) => {
      if (itemId.includes("bed") || itemId.includes("mattress")) return "#8b5cf6" // Purple for beds
      if (itemId.includes("sofa") || itemId.includes("chair")) return "#f59e0b" // Orange for seating
      if (itemId.includes("table")) return "#8b4513" // Brown for tables
      if (itemId.includes("refrigerator") || itemId.includes("microwave")) return "#e5e7eb" // Gray for appliances
      return "#3b82f6" // Blue default
    }

    return (
      <Box
        ref={meshRef}
        position={[position[0], startY, position[2]]}
        args={[scaleX, scaleY, scaleZ]}
        material-color={getItemColor(item.id)}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={getItemColor(item.id)} />
      </Box>
    )
  }

  const StorageUnit = () => {
    const packedItems = packItems(selectedItems, storageDimensions.width, storageDimensions.depth)
    const unitWidth = storageDimensions.width
    const unitDepth = storageDimensions.depth
    const unitHeight = storageDimensions.height

    return (
      <group>
        {/* Floor */}
        <mesh position={[0, 0, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[unitWidth + 0.5, unitDepth + 0.5]} />
          <meshStandardMaterial color="#d4c5b0" roughness={0.9} />
        </mesh>

        {/* Back wall */}
        <mesh position={[0, unitHeight / 2, -unitDepth / 2]} receiveShadow castShadow>
          <boxGeometry args={[unitWidth + 0.5, unitHeight, 0.15]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.8} />
        </mesh>

        {/* Left wall */}
        <mesh position={[-unitWidth / 2, unitHeight / 2, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.15, unitHeight, unitDepth + 0.5]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.8} />
        </mesh>

        {/* Right wall */}
        <mesh position={[unitWidth / 2, unitHeight / 2, 0]} receiveShadow castShadow>
          <boxGeometry args={[0.15, unitHeight, unitDepth + 0.5]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.8} />
        </mesh>

        {/* Ceiling */}
        <mesh position={[0, unitHeight, 0]} receiveShadow rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[unitWidth + 0.5, unitDepth + 0.5]} />
          <meshStandardMaterial color="#f5f0e8" roughness={0.7} />
        </mesh>

        {/* Realistic furniture items */}
        {packedItems.map((packed, index) => (
          <RealisticFurniture key={`${packed.item.id}-${index}`} item={packed.item} position={packed.position} />
        ))}
      </group>
    )
  }

  const addCatalogItem = (item) => {
    const currentQuantity = itemQuantities[item.id] || 0
    if (currentQuantity > 0) {
      // Update existing item quantity
      setSelectedItems((prev) =>
        prev.map((selectedItem) =>
          selectedItem.id === item.id ? { ...selectedItem, quantity: currentQuantity } : selectedItem,
        ),
      )
    } else {
      // Add new item
      setSelectedItems((prev) => [...prev, { ...item, quantity: currentQuantity }])
    }
  }

  const updateItemQuantity = (itemId, change) => {
    const newQuantity = Math.max(0, (itemQuantities[itemId] || 0) + change)
    setItemQuantities((prev) => ({ ...prev, [itemId]: newQuantity }))

    if (newQuantity > 0) {
      const catalogItem = Object.values(catalogItems)
        .flat()
        .find((item) => item.id === itemId)
      if (catalogItem) {
        setSelectedItems((prev) => {
          const existingIndex = prev.findIndex((item) => item.id === itemId)
          if (existingIndex >= 0) {
            return prev.map((item, index) => (index === existingIndex ? { ...item, quantity: newQuantity } : item))
          } else {
            return [...prev, { ...catalogItem, quantity: newQuantity }]
          }
        })
      }
    } else {
      // Remove item if quantity is 0
      setSelectedItems((prev) => prev.filter((item) => item.id !== itemId))
    }
  }

  const updateSelectedItemQuantity = (index, change) => {
    setSelectedItems((prev) => {
      const newItems = [...prev]
      const newQuantity = Math.max(1, newItems[index].quantity + change)
      newItems[index] = { ...newItems[index], quantity: newQuantity }

      // Update itemQuantities state as well
      setItemQuantities((prevQuantities) => ({
        ...prevQuantities,
        [newItems[index].id]: newQuantity,
      }))

      return newItems
    })
  }

  const removeSelectedItem = (index) => {
    const item = selectedItems[index]
    setSelectedItems((prev) => prev.filter((_, i) => i !== index))
    setItemQuantities((prev) => ({ ...prev, [item.id]: 0 }))
  }

  const selectRecommendation = (selectedRec) => {
    console.log("[v0] Selected recommendation:", selectedRec)
    // Here you could integrate with your API or handle the selection
  }

  // Function to handle bedroom preset selection
  const selectBedroomPreset = (bedroomType) => {
    const preset = bedroomPresets[bedroomType]
    if (!preset) return

    // Get all catalog items in a flat array
    const allCatalogItems = Object.values(catalogItems).flat()

    // Clear existing selections
    setSelectedItems([])
    setItemQuantities({})

    // Add preset items
    const newSelectedItems = []
    const newItemQuantities = {}

    preset.forEach(({ id, quantity }) => {
      const catalogItem = allCatalogItems.find((item) => item.id === id)
      if (catalogItem) {
        newSelectedItems.push({ ...catalogItem, quantity })
        newItemQuantities[id] = quantity
      }
    })

    setSelectedItems(newSelectedItems)
    setItemQuantities(newItemQuantities)

    console.log(`[v0] Added ${bedroomType} preset with ${newSelectedItems.length} items`)
  }

  const convertM3ToFt3 = (m3Value: number): number => {
    return m3Value * 35.3147
  }

  const parseAndConvertVolume = (volumeString: string): string => {
    // Handle ranges like "1-3 m³" or "30-50m³"
    const rangeMatch = volumeString.match(/(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\s*m³/i)
    if (rangeMatch) {
      const min = Number.parseFloat(rangeMatch[1])
      const max = Number.parseFloat(rangeMatch[2])
      const minFt3 = Math.round(convertM3ToFt3(min))
      const maxFt3 = Math.round(convertM3ToFt3(max))
      return `${minFt3}-${maxFt3}ft³`
    }

    // Handle single values like "5 m³" or "5m³"
    const singleMatch = volumeString.match(/(\d+(?:\.\d+)?)\s*m³/i)
    if (singleMatch) {
      const value = Number.parseFloat(singleMatch[1])
      const ft3 = Math.round(convertM3ToFt3(value))
      return `${ft3}ft³`
    }

    // If no match, return original string
    return volumeString
  }

  const parseStorageSize = (sizeString: string) => {
    // Parse formats like "5ft x 10ft", "5ft x 10ft x 8ft", "5' x 10'", etc.
    const match = sizeString.match(
      /(\d+(?:\.\d+)?)\s*(?:ft|'|feet)?\s*[x×]\s*(\d+(?:\.\d+)?)\s*(?:ft|'|feet)?(?:\s*[x×]\s*(\d+(?:\.\d+)?)\s*(?:ft|'|feet)?)?/i,
    )

    if (match) {
      const width = Number.parseFloat(match[1]) * 0.3048 // Convert feet to meters
      const depth = Number.parseFloat(match[2]) * 0.3048
      const height = match[3] ? Number.parseFloat(match[3]) * 0.3048 : 2.4 // Default 8ft height

      return { width, depth, height }
    }

    // Default dimensions if parsing fails
    return { width: 3.5, depth: 3.5, height: 4 }
  }

  const clearAll = () => {
    setSelectedItems([])
    setItemQuantities({})
    setRecommendations([])
    setHasCalculated(false)
    setSearchQuery("")
    setStorageDimensions({ width: 3.5, depth: 3.5, height: 4 })
    console.log("[v0] Cleared all items and reset calculator")
  }

  const calculateStorage = async () => {
    if (selectedItems.length > 0) {
      setHasCalculated(true)

      const itemNameMapping = {
        cot: "cot",
        "single-mattress": "mattress_single",
        "queen-king-mattress": "mattress_double",
        "bed-base-ensemble": "bed_base",
        "bed-base-frame": "bed_base",
        "single-bed": "bed_single",
        "queen-king-bed": "bed_queen",
        "sofa-2-seater": "sofa_2seater",
        "sofa-3-seater": "sofa_3seater",
        "coffee-table": "coffee_table",
        "tv-stand": "tv_stand",
        bookshelf: "bookshelf",
        refrigerator: "fridge",
        microwave: "microwave",
        "dining-table": "dining_table_4",
        "dining-chair": "dining_chair",
        "washing-machine": "washing_machine",
        dryer: "dryer",
        piano: "piano_upright",
        bbq: "bbq",
        "vacuum-cleaner": "vacuum_cleaner",
      }

      const calculationData = {
        calculationType: "items",
        items: selectedItems.map((item) => ({
          name: itemNameMapping[item.id] || item.id,
          quantity: item.quantity,
          ...(item.isCustom && {
            customDimensions: {
              width: item.width,
              height: item.height,
              depth: item.depth,
            },
          }),
        })),
        storageDuration: 3,
        customerInfo: {
          name: "Tjawanika",
          email: "decentncubet04@gmail.com",
          phone: "0786376580",
        },
        additionalServices: [],
        promotionCode: "",
        timestamp: new Date().toISOString(),
      }

      console.log("[v0] Sending data to API route:", calculationData)

      try {
        const response = await fetch("/api/calculate-storage", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(calculationData),
        })
        console.log("[v0] API response status:", response.status)

        if (response.ok) {
          const result = await response.json()
          console.log("[v0] Data sent successfully. Response:", result)

          if (result.recommendation && result.recommendation.aiInsights) {
            const aiInsights = result.recommendation.aiInsights
            console.log("[v0] Raw AI Insights:", aiInsights)

            try {
              // Remove markdown code blocks and parse JSON
              let jsonString = aiInsights

              // Remove \`\`\`json and \`\`\` markers
              jsonString = jsonString
                .replace(/```json\n?/g, "")
                .replace(/```\n?/g, "")
                .trim()

              // Parse the JSON array
              const parsedRecommendations = JSON.parse(jsonString)

              console.log("[v0] Parsed recommendations:", parsedRecommendations)

              if (Array.isArray(parsedRecommendations)) {
                const convertedRecommendations = parsedRecommendations.map((rec) => ({
                  ...rec,
                  space: rec.space ? parseAndConvertVolume(rec.space) : rec.space,
                  used: rec.used ? parseAndConvertVolume(rec.used) : rec.used,
                  // Also convert any volume mentions in description or other fields
                  description: rec.description
                    ? rec.description.replace(/(\d+(?:\.\d+)?)\s*-?\s*(\d+(?:\.\d+)?)?\s*m³/gi, (match) =>
                        parseAndConvertVolume(match),
                      )
                    : rec.description,
                  aiInsights: rec.aiInsights
                    ? rec.aiInsights.replace(/(\d+(?:\.\d+)?)\s*-?\s*(\d+(?:\.\d+)?)?\s*m³/gi, (match) =>
                        parseAndConvertVolume(match),
                      )
                    : rec.aiInsights,
                }))

                setRecommendations(convertedRecommendations)
                console.log("[v0] Converted recommendations to ft³:", convertedRecommendations)

                const selectedRec = convertedRecommendations.find((rec) => rec.selected)
                if (selectedRec && selectedRec.size) {
                  const newDimensions = parseStorageSize(selectedRec.size)
                  setStorageDimensions(newDimensions)
                  console.log("[v0] Updated storage dimensions:", newDimensions)
                }
              } else {
                console.error("[v0] Parsed data is not an array:", parsedRecommendations)
                setRecommendations([])
              }
            } catch (parseError) {
              console.error("[v0] Error parsing AI insights:", parseError)
              console.error("[v0] AI Insights content:", aiInsights)
              setRecommendations([])
            }
          } else {
            // Fallback to empty array if no recommendations
            setRecommendations([])
            console.log("[v0] No recommendations in response")
          }
        } else {
          const error = await response.json()
          console.error("[v0] API error:", error)
          setRecommendations([])
        }
      } catch (error) {
        console.error("[v0] Error sending data:", error)
        setRecommendations([])
      }

      console.log("[v0] Calculating storage for items:", selectedItems)
    }
  }

  const addCustomItem = () => {
    if (customItem.name && customItem.width && customItem.height && customItem.depth) {
      const customItemId = `custom-${Date.now()}`
      const newCustomItem = {
        ...customItem,
        id: customItemId,
        isCustom: true,
        quantity: 1,
      }

      setSelectedItems([...selectedItems, newCustomItem])

      setItemQuantities((prev) => ({
        ...prev,
        [customItemId]: 1,
      }))

      setCustomItem({ name: "", weight: "", width: "", depth: "", height: "" })
      setShowCustomModal(false)
    }
  }

  const getFilteredCatalogItems = () => {
    if (selectedCategory === "QUICK_QUOTE" || !catalogItems[selectedCategory]) {
      return []
    }

    if (!searchQuery.trim()) {
      return catalogItems[selectedCategory]
    }

    const query = searchQuery.toLowerCase()
    return catalogItems[selectedCategory].filter((item) => item.name.toLowerCase().includes(query))
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-5xl font-bold text-foreground mb-2">Storage Calculator</h1>
          <p className="text-lg text-muted-foreground">
            Fast, accurate and easy to use. Calculate your storage needs seamlessly.
          </p>
        </div>
      </div>

      <div className="bg-card border-b border-border sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-wrap items-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id)
                  setSearchQuery("")
                }}
                className={`px-5 py-2.5 rounded-full font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category.label}
              </button>
            ))}

            {selectedCategory !== "QUICK_QUOTE" && (
              <div className="flex-1 min-w-[200px] max-w-xs ml-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                  <input
                    type="text"
                    placeholder="Search items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-muted border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {selectedCategory === "QUICK_QUOTE" && (
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Quick Quote by Room Size</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {roomSizes.map((room) => (
              <button
                key={room.id}
                onClick={() => selectBedroomPreset(room.id)}
                className="bg-card border-2 border-border rounded-2xl p-6 hover:border-primary hover:shadow-lg transition-all group"
              >
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-3 mx-auto group-hover:bg-secondary/20 transition-colors">
                  <span className="text-3xl">🏠</span>
                </div>
                <span className="text-sm font-medium text-foreground">{room.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedCategory !== "QUICK_QUOTE" && (
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Select Items</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {getFilteredCatalogItems().map((item) => (
              <div key={item.id} className="group relative">
                <div className="bg-card border-2 border-border rounded-xl p-3 hover:border-primary hover:shadow-md transition-all">
                  <div className="aspect-square bg-muted rounded-lg mb-2 relative overflow-hidden">
                    <FurnitureIcon3D itemId={item.id} />

                    <div className="absolute inset-0 bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="flex items-center gap-1 bg-card rounded-full px-2 py-1 shadow-lg">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            updateItemQuantity(item.id, -1)
                          }}
                          className="w-6 h-6 bg-muted rounded-full flex items-center justify-center hover:bg-muted/80"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-semibold min-w-[24px] text-center">
                          {itemQuantities[item.id] || 0}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            updateItemQuantity(item.id, 1)
                          }}
                          className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-foreground block text-center leading-tight">
                    {item.name}
                  </span>
                  {itemQuantities[item.id] > 0 && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center text-xs font-bold shadow-md">
                      {itemQuantities[item.id]}
                    </div>
                  )}
                </div>
              </div>
            ))}

            <div className="group relative">
              <button
                onClick={() => setShowCustomModal(true)}
                className="w-full bg-card border-2 border-dashed border-border rounded-xl p-3 hover:border-primary hover:shadow-md transition-all"
              >
                <div className="aspect-square bg-muted rounded-lg mb-2 flex items-center justify-center">
                  <Plus size={32} className="text-muted-foreground" />
                </div>
                <span className="text-xs font-medium text-muted-foreground block text-center leading-tight">
                  Custom Item
                </span>
              </button>
            </div>
          </div>

          {getFilteredCatalogItems().length === 0 && searchQuery && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No items found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
            <div className="h-[500px]">
              <Canvas camera={{ position: [5, 4, 5], fov: 50 }} shadows gl={{ antialias: true }} dpr={[1, 2]}>
                <color attach="background" args={["#f8f6f3"]} />
                <ambientLight intensity={0.5} />
                <directionalLight
                  position={[5, 8, 5]}
                  intensity={1.2}
                  castShadow
                  shadow-mapSize-width={2048}
                  shadow-mapSize-height={2048}
                  shadow-camera-left={-5}
                  shadow-camera-right={5}
                  shadow-camera-top={5}
                  shadow-camera-bottom={-5}
                />
                <directionalLight position={[-3, 5, -3]} intensity={0.4} />
                <hemisphereLight intensity={0.3} groundColor="#d4c5b0" />
                <StorageUnit />
                <OrbitControls
                  enablePan={false}
                  enableZoom={true}
                  minDistance={4}
                  maxDistance={12}
                  maxPolarAngle={Math.PI / 2.2}
                />
                <Environment preset="apartment" />
              </Canvas>
            </div>
          </div>

          <div className="bg-card rounded-2xl shadow-lg p-6 border border-border">
            {!hasCalculated && selectedItems.length > 0 ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-foreground">Selected Items</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={clearAll}
                      className="px-6 py-2.5 bg-muted text-foreground rounded-full text-sm font-semibold hover:bg-muted/80 transition-colors shadow-md border border-border"
                    >
                      CLEAR ALL
                    </button>
                    <button
                      onClick={calculateStorage}
                      className="px-6 py-2.5 bg-secondary text-secondary-foreground rounded-full text-sm font-semibold hover:bg-secondary/90 transition-colors shadow-md"
                    >
                      CALCULATE
                    </button>
                  </div>
                </div>

                <div className="max-h-[400px] overflow-y-auto space-y-3 pr-2">
                  {selectedItems.map((item, index) => (
                    <div key={index} className="bg-muted/50 rounded-xl p-4 border border-border">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-foreground">{item.name}</h4>
                        <button
                          onClick={() => removeSelectedItem(index)}
                          className="text-destructive hover:text-destructive/80 transition-colors"
                        >
                          <X size={18} />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        <span className="font-medium">W:</span> {item.width} In ×{" "}
                        <span className="font-medium">H:</span> {item.height} In ×{" "}
                        <span className="font-medium">D:</span> {item.depth} In
                      </p>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Quantity:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateSelectedItemQuantity(index, -1)}
                            className="w-7 h-7 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-semibold min-w-[24px] text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateSelectedItemQuantity(index, 1)}
                            className="w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : hasCalculated ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-foreground">We Recommend</h3>
                  <button
                    onClick={() => setHasCalculated(false)}
                    className="px-6 py-2.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors shadow-md"
                  >
                    EDIT
                  </button>
                </div>

                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                  {recommendations.length > 0 ? (
                    recommendations.map((rec, index) => (
                      <div
                        key={index}
                        onClick={() => selectRecommendation(rec)}
                        className={`p-5 rounded-xl border-2 transition-all cursor-pointer ${
                          rec.selected
                            ? "border-primary bg-primary/5 shadow-md"
                            : "border-border hover:border-primary/50 hover:shadow-sm"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-bold text-foreground text-lg mb-1">{rec.size}</h4>
                            <p className="text-secondary font-semibold">{rec.price}</p>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                        <div className="flex justify-between items-center text-sm bg-muted/50 rounded-lg p-2">
                          <span className="text-muted-foreground">Space: {rec.space}</span>
                          {rec.used && <span className="text-primary font-medium">Used: {rec.used}</span>}
                        </div>
                        {rec.aiInsights && (
                          <div className="mt-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
                            <p className="text-xs text-foreground/80 line-clamp-3">{rec.aiInsights}</p>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                      </div>
                      <p className="text-muted-foreground">Loading recommendations...</p>
                    </div>
                  )}
                </div>

                {recommendations.length > 0 && (
                  <button className="w-full mt-6 bg-secondary text-secondary-foreground py-3.5 rounded-xl font-bold hover:bg-secondary/90 transition-colors shadow-md">
                    RESERVE UNIT
                  </button>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-[400px] text-muted-foreground">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
                  <span className="text-5xl">📦</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">No items selected</h3>
                <p className="text-sm text-center">Select items from the categories above to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showCustomModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-card rounded-2xl p-8 w-full max-w-md shadow-2xl border border-border">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-foreground">Add Custom Item</h3>
              <button
                onClick={() => setShowCustomModal(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Item Name"
                value={customItem.name}
                onChange={(e) => setCustomItem({ ...customItem, name: e.target.value })}
                className="w-full p-3 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              />
              <input
                type="text"
                placeholder="Weight (Optional)"
                value={customItem.weight}
                onChange={(e) => setCustomItem({ ...customItem, weight: e.target.value })}
                className="w-full p-3 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
              />
              <div className="grid grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Width (in)"
                  value={customItem.width}
                  onChange={(e) => setCustomItem({ ...customItem, width: e.target.value })}
                  className="p-3 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                />
                <input
                  type="text"
                  placeholder="Depth (in)"
                  value={customItem.depth}
                  onChange={(e) => setCustomItem({ ...customItem, depth: e.target.value })}
                  className="p-3 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                />
                <input
                  type="text"
                  placeholder="Height (in)"
                  value={customItem.height}
                  onChange={(e) => setCustomItem({ ...customItem, height: e.target.value })}
                  className="p-3 bg-muted border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                />
              </div>
            </div>

            <button
              onClick={addCustomItem}
              className="w-full mt-6 bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold hover:bg-primary/90 transition-colors shadow-md"
            >
              CREATE ITEM
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default StorageCalculator
