"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Camera, Monitor, Palette, Volume2, Download } from "lucide-react";
import { useState } from "react";
import CameraTroubleshoot from "./CameraTroubleshoot";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({
  isOpen = false,
  onClose,
}: SettingsModalProps) {
  const [activeTab, setActiveTab] = useState("camera");
  const [settings, setSettings] = useState({
    countdownDuration: 3,
    photoQuality: 0.9,
    autoSave: true,
    autoPrint: false,
    enableSound: true,
    fullscreenMode: false,
    theme: "default",
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const tabs = [
    { id: "camera", label: "Camera", icon: Camera },
    { id: "troubleshoot", label: "Troubleshoot", icon: Camera },
    { id: "display", label: "Display", icon: Monitor },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "output", label: "Output", icon: Download },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-neutral-200">
              <h2 className="text-2xl font-display font-bold text-neutral-900">
                Settings
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-neutral-100 transition-colors"
              >
                <X className="w-5 h-5 text-neutral-600" />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-neutral-200">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 transition-colors ${
                      activeTab === tab.id
                        ? "text-primary-600 border-b-2 border-primary-600 bg-primary-50"
                        : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              <AnimatePresence mode="wait">
                {activeTab === "camera" && (
                  <motion.div
                    key="camera"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Countdown Duration (seconds)
                      </label>
                      <input
                        type="range"
                        min="1"
                        max="5"
                        value={settings.countdownDuration}
                        onChange={(e) =>
                          handleSettingChange(
                            "countdownDuration",
                            parseInt(e.target.value)
                          )
                        }
                        className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-xs text-neutral-500 mt-1">
                        <span>1s</span>
                        <span>5s</span>
                      </div>
                      <p className="text-sm text-neutral-600 mt-2">
                        Current: {settings.countdownDuration} seconds
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Photo Quality
                      </label>
                      <input
                        type="range"
                        min="0.5"
                        max="1"
                        step="0.1"
                        value={settings.photoQuality}
                        onChange={(e) =>
                          handleSettingChange(
                            "photoQuality",
                            parseFloat(e.target.value)
                          )
                        }
                        className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer"
                      />
                      <div className="flex justify-between text-xs text-neutral-500 mt-1">
                        <span>50%</span>
                        <span>100%</span>
                      </div>
                      <p className="text-sm text-neutral-600 mt-2">
                        Current: {Math.round(settings.photoQuality * 100)}%
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <label className="text-sm font-medium text-neutral-700">
                          Enable Sound Effects
                        </label>
                        <p className="text-xs text-neutral-500">
                          Play sounds during countdown and capture
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          handleSettingChange(
                            "enableSound",
                            !settings.enableSound
                          )
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          settings.enableSound
                            ? "bg-primary-600"
                            : "bg-neutral-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            settings.enableSound
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTab === "troubleshoot" && (
                  <motion.div
                    key="troubleshoot"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <CameraTroubleshoot />
                  </motion.div>
                )}

                {activeTab === "display" && (
                  <motion.div
                    key="display"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <label className="text-sm font-medium text-neutral-700">
                          Fullscreen Mode
                        </label>
                        <p className="text-xs text-neutral-500">
                          Launch in fullscreen for kiosk use
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          handleSettingChange(
                            "fullscreenMode",
                            !settings.fullscreenMode
                          )
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          settings.fullscreenMode
                            ? "bg-primary-600"
                            : "bg-neutral-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            settings.fullscreenMode
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Theme
                      </label>
                      <select
                        value={settings.theme}
                        onChange={(e) =>
                          handleSettingChange("theme", e.target.value)
                        }
                        className="w-full px-4 py-2 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="default">Default</option>
                        <option value="dark">Dark</option>
                        <option value="light">Light</option>
                        <option value="colorful">Colorful</option>
                      </select>
                    </div>
                  </motion.div>
                )}

                {activeTab === "appearance" && (
                  <motion.div
                    key="appearance"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                        Customize Your Brand
                      </h3>
                      <p className="text-sm text-neutral-600 mb-4">
                        Personalize the photobooth with your own branding and
                        colors.
                      </p>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-2">
                            Primary Color
                          </label>
                          <input
                            type="color"
                            defaultValue="#6366f1"
                            className="w-full h-10 rounded-xl border border-neutral-300"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-neutral-700 mb-2">
                            Accent Color
                          </label>
                          <input
                            type="color"
                            defaultValue="#a855f7"
                            className="w-full h-10 rounded-xl border border-neutral-300"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "output" && (
                  <motion.div
                    key="output"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <label className="text-sm font-medium text-neutral-700">
                          Auto Save Photos
                        </label>
                        <p className="text-xs text-neutral-500">
                          Automatically save all captured photos
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          handleSettingChange("autoSave", !settings.autoSave)
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          settings.autoSave
                            ? "bg-primary-600"
                            : "bg-neutral-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            settings.autoSave
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <label className="text-sm font-medium text-neutral-700">
                          Auto Print
                        </label>
                        <p className="text-xs text-neutral-500">
                          Automatically print photos after capture
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          handleSettingChange("autoPrint", !settings.autoPrint)
                        }
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          settings.autoPrint
                            ? "bg-primary-600"
                            : "bg-neutral-300"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            settings.autoPrint
                              ? "translate-x-6"
                              : "translate-x-1"
                          }`}
                        />
                      </button>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Save Directory
                      </label>
                      <input
                        type="text"
                        defaultValue="./captures"
                        className="w-full px-4 py-2 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Enter save directory path"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="flex justify-end space-x-3 p-6 border-t border-neutral-200">
              <button onClick={onClose} className="btn-secondary">
                Cancel
              </button>
              <button onClick={onClose} className="btn-primary">
                Save Settings
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
